import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTables1775772617399 implements MigrationInterface {
    name = 'CreateTables1775772617399'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."agendamentos_status_enum" AS ENUM('Pendente', 'Concluído', 'Cancelado')`);
        await queryRunner.query(`CREATE TABLE "agendamentos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "data" date NOT NULL, "hora" TIME NOT NULL, "observacao" character varying NOT NULL, "status" "public"."agendamentos_status_enum" NOT NULL DEFAULT 'Pendente', "valor_cobrado" numeric(10,2) NOT NULL, "pet_id" uuid NOT NULL, "servico_id" uuid NOT NULL, CONSTRAINT "PK_3890b7448ebc7efdfd1d43bf0c7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."servicos_tipo_enum" AS ENUM('BANHO', 'TOSA', 'CONSULTA')`);
        await queryRunner.query(`CREATE TABLE "servicos" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "tipo" "public"."servicos_tipo_enum" NOT NULL, "preco" integer NOT NULL, "dono_id" uuid NOT NULL, CONSTRAINT "PK_91c99670ea2115d2028a48c5e0e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "dono" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nome" character varying NOT NULL, "contato" character varying NOT NULL, CONSTRAINT "PK_390525bb4991c6d4862336e45cd" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "pets" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "nome" character varying NOT NULL, "raca" character varying NOT NULL, "dono_id" uuid NOT NULL, "cor" character varying NOT NULL, CONSTRAINT "PK_d01e9e7b4ada753c826720bee8b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "agendamentos" ADD CONSTRAINT "FK_dbe502575c8bb88c2c939fb4aef" FOREIGN KEY ("pet_id") REFERENCES "pets"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "agendamentos" ADD CONSTRAINT "FK_32b9bd3190245a0077cdf41d95f" FOREIGN KEY ("servico_id") REFERENCES "servicos"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "servicos" ADD CONSTRAINT "FK_6b981e4cd86aa1db9a993b9bb37" FOREIGN KEY ("dono_id") REFERENCES "dono"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "pets" ADD CONSTRAINT "FK_431600f6b8a4a18790c390c5b6f" FOREIGN KEY ("dono_id") REFERENCES "dono"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pets" DROP CONSTRAINT "FK_431600f6b8a4a18790c390c5b6f"`);
        await queryRunner.query(`ALTER TABLE "servicos" DROP CONSTRAINT "FK_6b981e4cd86aa1db9a993b9bb37"`);
        await queryRunner.query(`ALTER TABLE "agendamentos" DROP CONSTRAINT "FK_32b9bd3190245a0077cdf41d95f"`);
        await queryRunner.query(`ALTER TABLE "agendamentos" DROP CONSTRAINT "FK_dbe502575c8bb88c2c939fb4aef"`);
        await queryRunner.query(`DROP TABLE "pets"`);
        await queryRunner.query(`DROP TABLE "dono"`);
        await queryRunner.query(`DROP TABLE "servicos"`);
        await queryRunner.query(`DROP TYPE "public"."servicos_tipo_enum"`);
        await queryRunner.query(`DROP TABLE "agendamentos"`);
        await queryRunner.query(`DROP TYPE "public"."agendamentos_status_enum"`);
    }

}
