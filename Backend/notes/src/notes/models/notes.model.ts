import { Injectable } from "@nestjs/common";
import { Column, DataType, Model, Table } from "sequelize-typescript";
import { v4 as UUID } from 'uuid';

@Injectable()
@Table({
    tableName: 'notes',
    name: { singular: 'note', plural: 'notes' },
    underscored: true,
    timestamps: true,
    paranoid: true,
})
export class NotesModel extends Model<NotesModel> {
    @Column({
        unique: true,
        primaryKey: true,
        allowNull: false,
        type: DataType.UUID,
        defaultValue: UUID,
    })
    id: string;

    @Column({
        type: DataType.STRING(500),
        allowNull: false
    })
    text: string;

    @Column({
        type: DataType.STRING(),
        allowNull: false
    })
    user: string;
}