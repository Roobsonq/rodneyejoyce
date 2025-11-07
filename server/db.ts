import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, guests, gifts, rsvpConfirmations, Guest, Gift, RsvpConfirmation } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Wedding RSVP queries
import { sql } from "drizzle-orm"; // adicione no topo do arquivo, se ainda não tiver

export async function getGuestByName(name: string): Promise<Guest | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get guest: database not available");
    return undefined;
  }

  // Normaliza o texto digitado
  const term = name.trim().toLowerCase();

  try {
    // Busca aproximada (sem diferença de maiúsculas/minúsculas e aceita parte do nome)
    const result = await db
      .select()
      .from(guests)
      .where(sql`LOWER(${guests.name}) LIKE ${'%' + term + '%'}`)
      .limit(1);

    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to search guest by name:", error);
    throw error;
  }
}

export async function getAllGifts(): Promise<Gift[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get gifts: database not available");
    return [];
  }

  try {
    return await db.select().from(gifts);
  } catch (error) {
    console.error("[Database] Failed to get gifts:", error);
    throw error;
  }
}

export async function getGiftById(id: number): Promise<Gift | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get gift: database not available");
    return undefined;
  }

  try {
    const result = await db.select().from(gifts).where(eq(gifts.id, id)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to get gift by id:", error);
    throw error;
  }
}

export async function confirmRsvp(guestName: string, giftId: number | null): Promise<RsvpConfirmation> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    // Get guest
    const guest = await getGuestByName(guestName);
    if (!guest) {
      throw new Error("Guest not found");
    }

    // If gift is selected, update gift status
    let giftName: string | null = null;
    if (giftId !== null) {
      const gift = await getGiftById(giftId);
      if (!gift) {
        throw new Error("Gift not found");
      }
      if (gift.isSelected) {
        throw new Error("Gift already selected");
      }
      giftName = gift.name;

      // Update gift as selected
      await db.update(gifts).set({
        isSelected: true,
        selectedByGuestId: guest.id,
        selectedByGuestName: guestName,
      }).where(eq(gifts.id, giftId));
    }

    // Update guest as confirmed
    await db.update(guests).set({
      confirmed: true,
      selectedGiftId: giftId,
    }).where(eq(guests.id, guest.id));

    // Create RSVP confirmation record
    await db.insert(rsvpConfirmations).values({
      guestId: guest.id,
      guestName: guestName,
      giftId: giftId,
      giftName: giftName,
      confirmed: true,
      emailSent: false,
    });

    // Get the inserted record
    const confirmations = await db.select().from(rsvpConfirmations)
      .where(eq(rsvpConfirmations.guestId, guest.id))
      .limit(1);

    return confirmations[0];
  } catch (error) {
    console.error("[Database] Failed to confirm RSVP:", error);
    throw error;
  }
}

export async function markEmailSent(confirmationId: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  try {
    await db.update(rsvpConfirmations).set({
      emailSent: true,
    }).where(eq(rsvpConfirmations.id, confirmationId));
  } catch (error) {
    console.error("[Database] Failed to mark email sent:", error);
    throw error;
  }
}
