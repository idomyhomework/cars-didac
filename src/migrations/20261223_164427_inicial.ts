import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_vehiculos_servicios" AS ENUM('garantia', 'financiacion', 'transporte', 'cambio_titularidad');
  CREATE TYPE "public"."enum_vehiculos_estado_comercial" AS ENUM('disponible', 'reservado', 'vendido');
  CREATE TYPE "public"."enum_vehiculos_carroceria" AS ENUM('berlina', 'suv', 'familiar', 'coupe', 'cabrio', 'monovolumen', 'pickup', 'furgoneta', 'deportivo', 'otro');
  CREATE TYPE "public"."enum_vehiculos_combustible" AS ENUM('gasolina', 'diesel', 'hibrido', 'hibrido_enchufable', 'electrico', 'glp', 'gnc');
  CREATE TYPE "public"."enum_vehiculos_transmision" AS ENUM('manual', 'automatico');
  CREATE TYPE "public"."enum_vehiculos_traccion" AS ENUM('delantera', 'trasera', 'total');
  CREATE TYPE "public"."enum_vehiculos_distintivo_ambiental" AS ENUM('cero', 'eco', 'c', 'b', 'sin');
  CREATE TYPE "public"."enum_vehiculos_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__vehiculos_v_version_servicios" AS ENUM('garantia', 'financiacion', 'transporte', 'cambio_titularidad');
  CREATE TYPE "public"."enum__vehiculos_v_version_estado_comercial" AS ENUM('disponible', 'reservado', 'vendido');
  CREATE TYPE "public"."enum__vehiculos_v_version_carroceria" AS ENUM('berlina', 'suv', 'familiar', 'coupe', 'cabrio', 'monovolumen', 'pickup', 'furgoneta', 'deportivo', 'otro');
  CREATE TYPE "public"."enum__vehiculos_v_version_combustible" AS ENUM('gasolina', 'diesel', 'hibrido', 'hibrido_enchufable', 'electrico', 'glp', 'gnc');
  CREATE TYPE "public"."enum__vehiculos_v_version_transmision" AS ENUM('manual', 'automatico');
  CREATE TYPE "public"."enum__vehiculos_v_version_traccion" AS ENUM('delantera', 'trasera', 'total');
  CREATE TYPE "public"."enum__vehiculos_v_version_distintivo_ambiental" AS ENUM('cero', 'eco', 'c', 'b', 'sin');
  CREATE TYPE "public"."enum__vehiculos_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_solicitudes_tipo" AS ENUM('a_la_carta', 'consulta_vehiculo', 'contacto', 'financiacion', 'valoracion');
  CREATE TYPE "public"."enum_solicitudes_estado" AS ENUM('nueva', 'contactada', 'en_busqueda', 'propuesta_enviada', 'cerrada_ganada', 'cerrada_perdida');
  CREATE TYPE "public"."enum_solicitudes_ac_carroceria" AS ENUM('berlina', 'suv', 'familiar', 'coupe', 'cabrio', 'monovolumen', 'pickup', 'furgoneta', 'deportivo', 'otro');
  CREATE TYPE "public"."enum_solicitudes_ac_combustible" AS ENUM('gasolina', 'diesel', 'hibrido', 'hibrido_enchufable', 'electrico', 'glp', 'gnc');
  CREATE TYPE "public"."enum_solicitudes_ac_transmision" AS ENUM('manual', 'automatico');
  CREATE TYPE "public"."enum_solicitudes_ac_traccion" AS ENUM('delantera', 'trasera', 'total');
  CREATE TYPE "public"."enum_users_roles" AS ENUM('admin', 'comercial');
  CREATE TABLE "vehiculos_servicios" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_vehiculos_servicios",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "vehiculos_equipamiento" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar
  );
  
  CREATE TABLE "vehiculos_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"imagen_id" integer
  );
  
  CREATE TABLE "vehiculos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"estado_comercial" "enum_vehiculos_estado_comercial" DEFAULT 'disponible',
  	"destacado" boolean DEFAULT false,
  	"orden_destacado" numeric,
  	"slug" varchar,
  	"marca" varchar,
  	"modelo" varchar,
  	"version" varchar,
  	"carroceria" "enum_vehiculos_carroceria",
  	"anio" numeric,
  	"kilometros" numeric,
  	"combustible" "enum_vehiculos_combustible",
  	"transmision" "enum_vehiculos_transmision",
  	"potencia_c_v" numeric,
  	"cilindrada" numeric,
  	"traccion" "enum_vehiculos_traccion",
  	"distintivo_ambiental" "enum_vehiculos_distintivo_ambiental",
  	"puertas" numeric,
  	"plazas" numeric,
  	"precio" numeric,
  	"garantia_meses" numeric,
  	"descripcion" jsonb,
  	"foto_principal_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_vehiculos_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_vehiculos_v_version_servicios" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__vehiculos_v_version_servicios",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_vehiculos_v_version_equipamiento" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vehiculos_v_version_galeria" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"imagen_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_vehiculos_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_titulo" varchar,
  	"version_estado_comercial" "enum__vehiculos_v_version_estado_comercial" DEFAULT 'disponible',
  	"version_destacado" boolean DEFAULT false,
  	"version_orden_destacado" numeric,
  	"version_slug" varchar,
  	"version_marca" varchar,
  	"version_modelo" varchar,
  	"version_version" varchar,
  	"version_carroceria" "enum__vehiculos_v_version_carroceria",
  	"version_anio" numeric,
  	"version_kilometros" numeric,
  	"version_combustible" "enum__vehiculos_v_version_combustible",
  	"version_transmision" "enum__vehiculos_v_version_transmision",
  	"version_potencia_c_v" numeric,
  	"version_cilindrada" numeric,
  	"version_traccion" "enum__vehiculos_v_version_traccion",
  	"version_distintivo_ambiental" "enum__vehiculos_v_version_distintivo_ambiental",
  	"version_puertas" numeric,
  	"version_plazas" numeric,
  	"version_precio" numeric,
  	"version_garantia_meses" numeric,
  	"version_descripcion" jsonb,
  	"version_foto_principal_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__vehiculos_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "solicitudes_val_fotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"imagen_id" integer NOT NULL
  );
  
  CREATE TABLE "solicitudes_notas_internas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nota" varchar NOT NULL
  );
  
  CREATE TABLE "solicitudes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"tipo" "enum_solicitudes_tipo" NOT NULL,
  	"estado" "enum_solicitudes_estado" DEFAULT 'nueva' NOT NULL,
  	"vehiculo_id" integer,
  	"nombre" varchar NOT NULL,
  	"telefono" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"consentimiento" boolean DEFAULT false NOT NULL,
  	"consentimiento_fecha" timestamp(3) with time zone,
  	"mensaje" varchar,
  	"ac_marca" varchar,
  	"ac_modelo" varchar,
  	"ac_version" varchar,
  	"ac_carroceria" "enum_solicitudes_ac_carroceria",
  	"ac_presupuestomin" numeric,
  	"ac_presupuestomax" numeric,
  	"ac_contemplagastos" boolean,
  	"ac_aniomin" numeric,
  	"ac_kmmax" numeric,
  	"ac_combustible" "enum_solicitudes_ac_combustible",
  	"ac_transmision" "enum_solicitudes_ac_transmision",
  	"ac_traccion" "enum_solicitudes_ac_traccion",
  	"ac_potencia" numeric,
  	"ac_colorexterior" varchar,
  	"ac_colorinterior" varchar,
  	"ac_equipamiento" varchar,
  	"ac_referenciaurl" varchar,
  	"ac_referencia_id" integer,
  	"val_marca" varchar,
  	"val_modelo" varchar,
  	"val_anio" numeric,
  	"val_km" numeric,
  	"val_estado" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_gallery_url" varchar,
  	"sizes_gallery_width" numeric,
  	"sizes_gallery_height" numeric,
  	"sizes_gallery_mime_type" varchar,
  	"sizes_gallery_filesize" numeric,
  	"sizes_gallery_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_roles" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_roles",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nombre" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"vehiculos_id" integer,
  	"solicitudes_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "configuracion" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"telefono" varchar,
  	"whatsapp" varchar,
  	"email" varchar,
  	"direccion" varchar,
  	"horarios" varchar,
  	"google_place_url" varchar,
  	"instagram" varchar,
  	"facebook" varchar,
  	"youtube" varchar,
  	"hero_titular" varchar,
  	"hero_subtitulo" varchar,
  	"hero_vehiculo_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "vehiculos_servicios" ADD CONSTRAINT "vehiculos_servicios_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vehiculos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehiculos_equipamiento" ADD CONSTRAINT "vehiculos_equipamiento_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehiculos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehiculos_galeria" ADD CONSTRAINT "vehiculos_galeria_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vehiculos_galeria" ADD CONSTRAINT "vehiculos_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."vehiculos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_foto_principal_id_media_id_fk" FOREIGN KEY ("foto_principal_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vehiculos_v_version_servicios" ADD CONSTRAINT "_vehiculos_v_version_servicios_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_vehiculos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vehiculos_v_version_equipamiento" ADD CONSTRAINT "_vehiculos_v_version_equipamiento_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vehiculos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vehiculos_v_version_galeria" ADD CONSTRAINT "_vehiculos_v_version_galeria_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vehiculos_v_version_galeria" ADD CONSTRAINT "_vehiculos_v_version_galeria_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_vehiculos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_vehiculos_v" ADD CONSTRAINT "_vehiculos_v_parent_id_vehiculos_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."vehiculos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vehiculos_v" ADD CONSTRAINT "_vehiculos_v_version_foto_principal_id_media_id_fk" FOREIGN KEY ("version_foto_principal_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_vehiculos_v" ADD CONSTRAINT "_vehiculos_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solicitudes_val_fotos" ADD CONSTRAINT "solicitudes_val_fotos_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solicitudes_val_fotos" ADD CONSTRAINT "solicitudes_val_fotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solicitudes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solicitudes_notas_internas" ADD CONSTRAINT "solicitudes_notas_internas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."solicitudes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "solicitudes" ADD CONSTRAINT "solicitudes_vehiculo_id_vehiculos_id_fk" FOREIGN KEY ("vehiculo_id") REFERENCES "public"."vehiculos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "solicitudes" ADD CONSTRAINT "solicitudes_ac_referencia_id_media_id_fk" FOREIGN KEY ("ac_referencia_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_roles" ADD CONSTRAINT "users_roles_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_vehiculos_fk" FOREIGN KEY ("vehiculos_id") REFERENCES "public"."vehiculos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_solicitudes_fk" FOREIGN KEY ("solicitudes_id") REFERENCES "public"."solicitudes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "configuracion" ADD CONSTRAINT "configuracion_hero_vehiculo_id_vehiculos_id_fk" FOREIGN KEY ("hero_vehiculo_id") REFERENCES "public"."vehiculos"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "vehiculos_servicios_order_idx" ON "vehiculos_servicios" USING btree ("order");
  CREATE INDEX "vehiculos_servicios_parent_idx" ON "vehiculos_servicios" USING btree ("parent_id");
  CREATE INDEX "vehiculos_equipamiento_order_idx" ON "vehiculos_equipamiento" USING btree ("_order");
  CREATE INDEX "vehiculos_equipamiento_parent_id_idx" ON "vehiculos_equipamiento" USING btree ("_parent_id");
  CREATE INDEX "vehiculos_galeria_order_idx" ON "vehiculos_galeria" USING btree ("_order");
  CREATE INDEX "vehiculos_galeria_parent_id_idx" ON "vehiculos_galeria" USING btree ("_parent_id");
  CREATE INDEX "vehiculos_galeria_imagen_idx" ON "vehiculos_galeria" USING btree ("imagen_id");
  CREATE INDEX "vehiculos_estado_comercial_idx" ON "vehiculos" USING btree ("estado_comercial");
  CREATE INDEX "vehiculos_destacado_idx" ON "vehiculos" USING btree ("destacado");
  CREATE UNIQUE INDEX "vehiculos_slug_idx" ON "vehiculos" USING btree ("slug");
  CREATE INDEX "vehiculos_marca_idx" ON "vehiculos" USING btree ("marca");
  CREATE INDEX "vehiculos_modelo_idx" ON "vehiculos" USING btree ("modelo");
  CREATE INDEX "vehiculos_carroceria_idx" ON "vehiculos" USING btree ("carroceria");
  CREATE INDEX "vehiculos_anio_idx" ON "vehiculos" USING btree ("anio");
  CREATE INDEX "vehiculos_kilometros_idx" ON "vehiculos" USING btree ("kilometros");
  CREATE INDEX "vehiculos_combustible_idx" ON "vehiculos" USING btree ("combustible");
  CREATE INDEX "vehiculos_transmision_idx" ON "vehiculos" USING btree ("transmision");
  CREATE INDEX "vehiculos_distintivo_ambiental_idx" ON "vehiculos" USING btree ("distintivo_ambiental");
  CREATE INDEX "vehiculos_precio_idx" ON "vehiculos" USING btree ("precio");
  CREATE INDEX "vehiculos_foto_principal_idx" ON "vehiculos" USING btree ("foto_principal_id");
  CREATE INDEX "vehiculos_meta_meta_image_idx" ON "vehiculos" USING btree ("meta_image_id");
  CREATE INDEX "vehiculos_updated_at_idx" ON "vehiculos" USING btree ("updated_at");
  CREATE INDEX "vehiculos_created_at_idx" ON "vehiculos" USING btree ("created_at");
  CREATE INDEX "vehiculos__status_idx" ON "vehiculos" USING btree ("_status");
  CREATE INDEX "_vehiculos_v_version_servicios_order_idx" ON "_vehiculos_v_version_servicios" USING btree ("order");
  CREATE INDEX "_vehiculos_v_version_servicios_parent_idx" ON "_vehiculos_v_version_servicios" USING btree ("parent_id");
  CREATE INDEX "_vehiculos_v_version_equipamiento_order_idx" ON "_vehiculos_v_version_equipamiento" USING btree ("_order");
  CREATE INDEX "_vehiculos_v_version_equipamiento_parent_id_idx" ON "_vehiculos_v_version_equipamiento" USING btree ("_parent_id");
  CREATE INDEX "_vehiculos_v_version_galeria_order_idx" ON "_vehiculos_v_version_galeria" USING btree ("_order");
  CREATE INDEX "_vehiculos_v_version_galeria_parent_id_idx" ON "_vehiculos_v_version_galeria" USING btree ("_parent_id");
  CREATE INDEX "_vehiculos_v_version_galeria_imagen_idx" ON "_vehiculos_v_version_galeria" USING btree ("imagen_id");
  CREATE INDEX "_vehiculos_v_parent_idx" ON "_vehiculos_v" USING btree ("parent_id");
  CREATE INDEX "_vehiculos_v_version_version_estado_comercial_idx" ON "_vehiculos_v" USING btree ("version_estado_comercial");
  CREATE INDEX "_vehiculos_v_version_version_destacado_idx" ON "_vehiculos_v" USING btree ("version_destacado");
  CREATE INDEX "_vehiculos_v_version_version_slug_idx" ON "_vehiculos_v" USING btree ("version_slug");
  CREATE INDEX "_vehiculos_v_version_version_marca_idx" ON "_vehiculos_v" USING btree ("version_marca");
  CREATE INDEX "_vehiculos_v_version_version_modelo_idx" ON "_vehiculos_v" USING btree ("version_modelo");
  CREATE INDEX "_vehiculos_v_version_version_carroceria_idx" ON "_vehiculos_v" USING btree ("version_carroceria");
  CREATE INDEX "_vehiculos_v_version_version_anio_idx" ON "_vehiculos_v" USING btree ("version_anio");
  CREATE INDEX "_vehiculos_v_version_version_kilometros_idx" ON "_vehiculos_v" USING btree ("version_kilometros");
  CREATE INDEX "_vehiculos_v_version_version_combustible_idx" ON "_vehiculos_v" USING btree ("version_combustible");
  CREATE INDEX "_vehiculos_v_version_version_transmision_idx" ON "_vehiculos_v" USING btree ("version_transmision");
  CREATE INDEX "_vehiculos_v_version_version_distintivo_ambiental_idx" ON "_vehiculos_v" USING btree ("version_distintivo_ambiental");
  CREATE INDEX "_vehiculos_v_version_version_precio_idx" ON "_vehiculos_v" USING btree ("version_precio");
  CREATE INDEX "_vehiculos_v_version_version_foto_principal_idx" ON "_vehiculos_v" USING btree ("version_foto_principal_id");
  CREATE INDEX "_vehiculos_v_version_meta_version_meta_image_idx" ON "_vehiculos_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_vehiculos_v_version_version_updated_at_idx" ON "_vehiculos_v" USING btree ("version_updated_at");
  CREATE INDEX "_vehiculos_v_version_version_created_at_idx" ON "_vehiculos_v" USING btree ("version_created_at");
  CREATE INDEX "_vehiculos_v_version_version__status_idx" ON "_vehiculos_v" USING btree ("version__status");
  CREATE INDEX "_vehiculos_v_created_at_idx" ON "_vehiculos_v" USING btree ("created_at");
  CREATE INDEX "_vehiculos_v_updated_at_idx" ON "_vehiculos_v" USING btree ("updated_at");
  CREATE INDEX "_vehiculos_v_latest_idx" ON "_vehiculos_v" USING btree ("latest");
  CREATE INDEX "solicitudes_val_fotos_order_idx" ON "solicitudes_val_fotos" USING btree ("_order");
  CREATE INDEX "solicitudes_val_fotos_parent_id_idx" ON "solicitudes_val_fotos" USING btree ("_parent_id");
  CREATE INDEX "solicitudes_val_fotos_imagen_idx" ON "solicitudes_val_fotos" USING btree ("imagen_id");
  CREATE INDEX "solicitudes_notas_internas_order_idx" ON "solicitudes_notas_internas" USING btree ("_order");
  CREATE INDEX "solicitudes_notas_internas_parent_id_idx" ON "solicitudes_notas_internas" USING btree ("_parent_id");
  CREATE INDEX "solicitudes_vehiculo_idx" ON "solicitudes" USING btree ("vehiculo_id");
  CREATE INDEX "solicitudes_ac_referencia_idx" ON "solicitudes" USING btree ("ac_referencia_id");
  CREATE INDEX "solicitudes_updated_at_idx" ON "solicitudes" USING btree ("updated_at");
  CREATE INDEX "solicitudes_created_at_idx" ON "solicitudes" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_gallery_sizes_gallery_filename_idx" ON "media" USING btree ("sizes_gallery_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_roles_order_idx" ON "users_roles" USING btree ("order");
  CREATE INDEX "users_roles_parent_idx" ON "users_roles" USING btree ("parent_id");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_vehiculos_id_idx" ON "payload_locked_documents_rels" USING btree ("vehiculos_id");
  CREATE INDEX "payload_locked_documents_rels_solicitudes_id_idx" ON "payload_locked_documents_rels" USING btree ("solicitudes_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "configuracion_hero_vehiculo_idx" ON "configuracion" USING btree ("hero_vehiculo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "vehiculos_servicios" CASCADE;
  DROP TABLE "vehiculos_equipamiento" CASCADE;
  DROP TABLE "vehiculos_galeria" CASCADE;
  DROP TABLE "vehiculos" CASCADE;
  DROP TABLE "_vehiculos_v_version_servicios" CASCADE;
  DROP TABLE "_vehiculos_v_version_equipamiento" CASCADE;
  DROP TABLE "_vehiculos_v_version_galeria" CASCADE;
  DROP TABLE "_vehiculos_v" CASCADE;
  DROP TABLE "solicitudes_val_fotos" CASCADE;
  DROP TABLE "solicitudes_notas_internas" CASCADE;
  DROP TABLE "solicitudes" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_roles" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "configuracion" CASCADE;
  DROP TYPE "public"."enum_vehiculos_servicios";
  DROP TYPE "public"."enum_vehiculos_estado_comercial";
  DROP TYPE "public"."enum_vehiculos_carroceria";
  DROP TYPE "public"."enum_vehiculos_combustible";
  DROP TYPE "public"."enum_vehiculos_transmision";
  DROP TYPE "public"."enum_vehiculos_traccion";
  DROP TYPE "public"."enum_vehiculos_distintivo_ambiental";
  DROP TYPE "public"."enum_vehiculos_status";
  DROP TYPE "public"."enum__vehiculos_v_version_servicios";
  DROP TYPE "public"."enum__vehiculos_v_version_estado_comercial";
  DROP TYPE "public"."enum__vehiculos_v_version_carroceria";
  DROP TYPE "public"."enum__vehiculos_v_version_combustible";
  DROP TYPE "public"."enum__vehiculos_v_version_transmision";
  DROP TYPE "public"."enum__vehiculos_v_version_traccion";
  DROP TYPE "public"."enum__vehiculos_v_version_distintivo_ambiental";
  DROP TYPE "public"."enum__vehiculos_v_version_status";
  DROP TYPE "public"."enum_solicitudes_tipo";
  DROP TYPE "public"."enum_solicitudes_estado";
  DROP TYPE "public"."enum_solicitudes_ac_carroceria";
  DROP TYPE "public"."enum_solicitudes_ac_combustible";
  DROP TYPE "public"."enum_solicitudes_ac_transmision";
  DROP TYPE "public"."enum_solicitudes_ac_traccion";
  DROP TYPE "public"."enum_users_roles";`)
}
