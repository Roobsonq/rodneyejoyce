CREATE TABLE `gifts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(500) NOT NULL,
	`isSelected` boolean NOT NULL DEFAULT false,
	`selectedByGuestId` int,
	`selectedByGuestName` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `gifts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `guests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`confirmed` boolean NOT NULL DEFAULT false,
	`selectedGiftId` int,
	`confirmationEmail` varchar(320),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `guests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `rsvpConfirmations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`guestId` int NOT NULL,
	`guestName` varchar(255) NOT NULL,
	`giftId` int,
	`giftName` varchar(500),
	`confirmed` boolean NOT NULL,
	`emailSent` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `rsvpConfirmations_id` PRIMARY KEY(`id`)
);
