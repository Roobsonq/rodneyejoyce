import { drizzle } from "drizzle-orm/mysql2";
import { guests, gifts } from "./drizzle/schema.ts";

const db = drizzle(process.env.DATABASE_URL);

const guestsList = [
  "Joyce Ribeiro",
  "Agnaldo e Orlinda",
  "Kevin e Maria Vitória",
  "Aldemiro e Sandra",
  "Laura",
  "Alessandra",
  "Leandro e Cida",
  "Andrey Miranda",
  "Lorena e Cleber",
  "Antônia, Cristiano, Bruno e Luciana",
  "Luciana",
  "Cássia, Gilmar, Gustavo e Júlia",
  "Ludmila e Maxsuel Cruz",
  "Cecília",
  "Luiz Cláudio, Lilian, Lívia e Luiz Otávio",
  "Christian Miranda",
  "Marcelo e Fran",
  "Claudia, Esposo, Alisson e Merlinda",
  "Marcus Vinícius e Geyse",
  "Crislany e Dalvan",
  "Maria Aparecida e Pedro Miranda",
  "Daniele e Gabriel",
  "Maria de Jesus e Giovani",
  "Deuseni",
  "Maria de Jesus e Valdecy",
  "Dirce e Beto",
  "Maria Terezinha e Cristiano",
  "Domingas",
  "Matheus",
  "Edcarlos e Erick",
  "Miguel e Dalva",
  "Elaine, Rafael e Bruna",
  "Miguel e Daniela",
  "Erlandes, Nilza e Pedro Vitor",
  "Nivaldo, Simone, Matheus, Fabrício, Fernanda, Lucílio, Nicolas e Pietro",
  "Emanuel e Viviene",
  "Filomeno",
  "Patrícia, Paulo, Ananda, Pedro Lorenzo e Maria Helena",
  "Gabriel e Ana Flávia",
  "Gil, Josy e Pedro",
  "Pedrelina, José Darci e José Roberto",
  "Ingrid, Farley, Ana Júlia e Maysa",
  "Renata, Jorge, Sophia e Maria Alice",
  "Isaias, Ediléia, Davi e Cauã",
  "Roberth e Fernanda",
  "Ismael, Jaqueline e Vitor",
  "Robson e Emily",
  "Jackson",
  "Rosely e Yasmin",
  "Jessika e Rony",
  "Rosilene e José Aparecido",
  "João",
  "Sinvaldo, Claudete, João Vitor e Milene",
  "João Luiz e Maria dos Anjos",
  "Tânia e Graziela",
  "José Osvaldo e Cleonice",
  "Thiago",
  "Tia Cida e Tio Nô",
  "Tony",
  "Vanderley e Maria",
  "Victória e Gilmar",
  "Vitor e Hemile Rayane",
  "Waldemar e Luciene",
  "Washington e Nádia"
];

const giftsList = [
  "Airfryer 127V",
  "Aparelho de jantar completo",
  "Aspirador de pó",
  "Batedeira 127V",
  "Cafeteira elétrica 127V",
  "Cafeteria expresso para capuccino 127V",
  "Cervejeira 127V",
  "Chaleira elétrica 127V",
  "Conjunto 3 formas para bolo/torta com fundo removível redondo antiaderente",
  "Conjunto de forma de bolo antiaderente",
  "Edredom casal",
  "Edredom casal",
  "Edredom casal",
  "Escorredor de arroz Brinox",
  "Escorredor de louça completo Brinox - aço inox",
  "Espremedor de frutas elétrico 127V",
  "Fervedor 1,8L inox",
  "Jogo de assadeiras antiaderente",
  "Jogo de bandeja retangular inox",
  "Jogo de cama de casal completo queen",
  "Jogo de copos de vidro",
  "Jogo de copos de vidro",
  "Jogo de faqueiro completo inox",
  "Jogo de frigideira antiaderente grande da tramontina",
  "Jogo de jarra de vidro com copos",
  "Jogo de lençol cama box queen",
  "Jogo de panelas de inox da tramontina",
  "Jogo de potes herméticos",
  "Jogo de pratos de vidro fundos",
  "Jogo de pratos de vidro rasos",
  "Jogo de pratos para sobremesa",
  "Jogo de talheres completo",
  "Jogo de toalhas de banho e rosto",
  "Jogo de travesseiros",
  "Jogo de xícara com pires",
  "Jogos de taças de vidro",
  "Kit cobre leito colcha casal queen",
  "Kit dois roupões de banho casal",
  "Kit faqueiro completo",
  "Kit para banheiro 06 peças",
  "Kit para churrasco brinox",
  "Lava e seca inox 12kg LG CV4 127V",
  "Lavadora de alta pressão 127V",
  "Liquidificador 127V",
  "Lixeira inox 5L brinox",
  "Manta casal microfibra",
  "Mixer 3 em 1 - 127V",
  "Panela a vapor elétrica 127V",
  "Panela de pressão grande",
  "Panela elétrica 127V",
  "Passadeira a vapor 127V",
  "Pipoqueira elétrica 127V",
  "Porta queijos inox tramontina",
  "Porta-temperos",
  "Processador de alimentos 127V",
  "Robô aspirador elétrico 127V",
  "Sanduicheira 127V",
  "Sousplat completo – kit 6 lugares",
  "Tábua de passar roupa",
  "Torradeira 127V",
  "Travessa"
];

async function seed() {
  try {
    console.log("Starting database seed...");
    
    // Clear existing data
    await db.delete(guests);
    await db.delete(gifts);
    
    // Insert guests
    console.log(`Inserting ${guestsList.length} guests...`);
    for (const guestName of guestsList) {
      await db.insert(guests).values({
        name: guestName,
        confirmed: false,
        selectedGiftId: null,
        confirmationEmail: null,
      });
    }
    
    // Insert gifts
    console.log(`Inserting ${giftsList.length} gifts...`);
    for (const giftName of giftsList) {
      await db.insert(gifts).values({
        name: giftName,
        isSelected: false,
        selectedByGuestId: null,
        selectedByGuestName: null,
      });
    }
    
    console.log("✅ Database seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seed();
