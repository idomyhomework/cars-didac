import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "configuracion" ADD COLUMN "carta_foto_id" integer;
  ALTER TABLE "configuracion" ADD CONSTRAINT "configuracion_carta_foto_id_media_id_fk" FOREIGN KEY ("carta_foto_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "configuracion_carta_foto_idx" ON "configuracion" USING btree ("carta_foto_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "configuracion" DROP CONSTRAINT "configuracion_carta_foto_id_media_id_fk";
  
  DROP INDEX "configuracion_carta_foto_idx";
  ALTER TABLE "configuracion" DROP COLUMN "carta_foto_id";`)
}
