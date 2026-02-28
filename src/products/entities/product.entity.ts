import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 255})
    name: string;

    @Column({ type: "varchar", length: 255})
    description: string;

    @Column({ type: "decimal", precision: 10, scale: 2})
    price: number;

    @Column({ type: "int"})
    stock: number;

    @Column({ type: "varchar", length: 255, nullable: true})
    category: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP"})
    createdAt: Date;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP"})
    updatedAt: Date;
}
