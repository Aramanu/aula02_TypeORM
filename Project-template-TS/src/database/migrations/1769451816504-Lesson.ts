import {MigrationInterface, QueryRunner, Table} from "typeorm";

export default class Lesson1769451816504 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: 'lesson',
                columns: [
                    {
                        name: 'id',
                        type: 'uuid',
                        isPrimary: true,
                        generationStrategy: 'uuid',
                        default: 'uuid_generate_v4()',
                    },
                    {
                        name: 'description',
                        type: 'varchar',
                    },
                    
                    {
                        name: 'created_At',
                        type: 'timestamp',
                        default: 'now()',
                    },
                    {
                        name: 'update_At',
                        type: 'timestamp',
                        default: 'now()',
                    },
                ],
            }),
        );      
    }
               

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable('lesson');      

    }

}
