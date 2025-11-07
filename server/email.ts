import { notifyOwner } from "./_core/notification";

export interface EmailPayload {
  guestName: string;
  giftName?: string;
  email: string;
}

/**
 * Send RSVP confirmation email to the owner
 * This uses the Manus notification system to alert the owner
 */
export async function sendRsvpConfirmationEmail(payload: EmailPayload): Promise<boolean> {
  try {
    const giftInfo = payload.giftName 
      ? `\n\nPresente Escolhido: ${payload.giftName}`
      : "\n\nNenhum presente foi selecionado.";

    const title = `Nova Confirmação de Presença - ${payload.guestName}`;
    const content = `
Novo RSVP Confirmado:

Convidado: ${payload.guestName}
${giftInfo}

Data/Hora: ${new Date().toLocaleString("pt-BR")}

Acesse o painel de administração para ver mais detalhes.
    `.trim();

    const result = await notifyOwner({ title, content });
    
    if (!result) {
      console.warn(`[Email] Failed to send notification for RSVP confirmation: ${payload.guestName}`);
    }
    
    return result;
  } catch (error) {
    console.error("[Email] Error sending RSVP confirmation:", error);
    return false;
  }
}

/**
 * Send a simple email notification
 */
export async function sendEmailNotification(
  title: string,
  content: string
): Promise<boolean> {
  try {
    return await notifyOwner({ title, content });
  } catch (error) {
    console.error("[Email] Error sending notification:", error);
    return false;
  }
}
