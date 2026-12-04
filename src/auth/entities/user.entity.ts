import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// ! ENTIDAD USER
@Entity({ name: 'users' })
export class User {
      
    // * PARAMETRO ID ( UUID )
    @PrimaryGeneratedColumn('uuid')
    public id!: string;
    
    // * PARAMETRO EMAIL ( UNIQUE )
    @Column('text', {
        unique: true,
        nullable: false,
    })
    public email!: string;
    
    // * PARAMETRO PASSWORD
    @Column('text', {
        nullable: false,
        select: false, // ? no se mostrara en cosultas
    })
    public password!: string;
    
    // * PARAMETRO FULLNAME
    @Column('text', {
        nullable: false,
    })
    public fullName!: string;
    
    // * PARAMETRO ISACTIVE ( FLAG )
    @Column('boolean', {
        default: true,
        nullable: false,
    })
    public isActive!: boolean;
    
    // * PARAMETRO ROLES USERS
    @Column('text', {
        array: true,
        nullable: false,
        default: ['user'],
    })
    public roles!: string[];
}
