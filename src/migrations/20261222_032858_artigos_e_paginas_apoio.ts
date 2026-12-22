import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_artigos_topicos" AS ENUM('socorro', 'beneficios-e-tarifas', 'orcamento', 'cortar-assinaturas', 'direitos-basicos', 'curriculo', 'precificacao', 'mei', 'renda-extra', 'renegociar-dividas', 'golpes-financeiros', 'cursos-rapidos', 'emprego-basico', 'fundo-de-emergencia', 'nome-sujo', 'vicios-e-bets', 'ferramentas-de-trabalho', 'trocar-de-emprego', 'escala-6x1', 'dividas-com-agiota', 'imposto-familiar', 'creche-e-rede-de-apoio', 'transporte', 'saude-e-trabalho', 'moradia', 'reserva-maior', 'carreira-e-negocio', 'realizar-sonho');
  CREATE TYPE "public"."enum_artigos_blocks_paragrafo_para" AS ENUM('emergencia', 'rendaApertada', 'rendaEquilibrada', 'baixaRenda', 'moraDeAluguel', 'financiaCasa', 'semMoradiaFixa', 'moraSozinho', 'moraComFamilia', 'temFilhos', 'filhoPequeno', 'semRedeApoio', 'redeApoioParcial', 'sustentaOutros', 'desempregado', 'trabalhoInformal', 'fazBicos', 'trabalhaComCarteira', 'escala6x1', 'longoDeslocamento', 'interior', 'mulher', 'homem', 'fuma', 'bebe', 'usaBets', 'temHabitoQueSuga', 'temDividas', 'dividasAtrasadas', 'negativado', 'talvezNegativado', 'dividaAgiota', 'sofreuGolpe', 'saudeAfastaTrabalho', 'sonhoCasa', 'sonhoNegocio', 'sonhoEstudo', 'sonhoEstabilidade');
  CREATE TYPE "public"."enum_artigos_blocks_faca_agora_para" AS ENUM('emergencia', 'rendaApertada', 'rendaEquilibrada', 'baixaRenda', 'moraDeAluguel', 'financiaCasa', 'semMoradiaFixa', 'moraSozinho', 'moraComFamilia', 'temFilhos', 'filhoPequeno', 'semRedeApoio', 'redeApoioParcial', 'sustentaOutros', 'desempregado', 'trabalhoInformal', 'fazBicos', 'trabalhaComCarteira', 'escala6x1', 'longoDeslocamento', 'interior', 'mulher', 'homem', 'fuma', 'bebe', 'usaBets', 'temHabitoQueSuga', 'temDividas', 'dividasAtrasadas', 'negativado', 'talvezNegativado', 'dividaAgiota', 'sofreuGolpe', 'saudeAfastaTrabalho', 'sonhoCasa', 'sonhoNegocio', 'sonhoEstudo', 'sonhoEstabilidade');
  CREATE TYPE "public"."enum_artigos_blocks_atencao_para" AS ENUM('emergencia', 'rendaApertada', 'rendaEquilibrada', 'baixaRenda', 'moraDeAluguel', 'financiaCasa', 'semMoradiaFixa', 'moraSozinho', 'moraComFamilia', 'temFilhos', 'filhoPequeno', 'semRedeApoio', 'redeApoioParcial', 'sustentaOutros', 'desempregado', 'trabalhoInformal', 'fazBicos', 'trabalhaComCarteira', 'escala6x1', 'longoDeslocamento', 'interior', 'mulher', 'homem', 'fuma', 'bebe', 'usaBets', 'temHabitoQueSuga', 'temDividas', 'dividasAtrasadas', 'negativado', 'talvezNegativado', 'dividaAgiota', 'sofreuGolpe', 'saudeAfastaTrabalho', 'sonhoCasa', 'sonhoNegocio', 'sonhoEstudo', 'sonhoEstabilidade');
  CREATE TYPE "public"."enum_artigos_blocks_saiba_mais_para" AS ENUM('emergencia', 'rendaApertada', 'rendaEquilibrada', 'baixaRenda', 'moraDeAluguel', 'financiaCasa', 'semMoradiaFixa', 'moraSozinho', 'moraComFamilia', 'temFilhos', 'filhoPequeno', 'semRedeApoio', 'redeApoioParcial', 'sustentaOutros', 'desempregado', 'trabalhoInformal', 'fazBicos', 'trabalhaComCarteira', 'escala6x1', 'longoDeslocamento', 'interior', 'mulher', 'homem', 'fuma', 'bebe', 'usaBets', 'temHabitoQueSuga', 'temDividas', 'dividasAtrasadas', 'negativado', 'talvezNegativado', 'dividaAgiota', 'sofreuGolpe', 'saudeAfastaTrabalho', 'sonhoCasa', 'sonhoNegocio', 'sonhoEstudo', 'sonhoEstabilidade');
  CREATE TYPE "public"."enum_artigos_eixo" AS ENUM('Sobrevivência', 'Direitos e proteção', 'Dívidas e crédito', 'Trabalho e renda', 'Família, moradia e mobilidade', 'Armadilhas e hábitos', 'Crescimento e propósito');
  CREATE TABLE "artigos_topicos" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_artigos_topicos",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "artigos_fontes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"orgao" varchar NOT NULL,
  	"titulo" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_paragrafo_para" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_artigos_blocks_paragrafo_para",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_paragrafo" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "artigos_blocks_faca_agora_itens" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_faca_agora_para" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_artigos_blocks_faca_agora_para",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_faca_agora" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "artigos_blocks_atencao_para" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_artigos_blocks_atencao_para",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_atencao" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"texto" varchar NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "artigos_blocks_saiba_mais_para" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_artigos_blocks_saiba_mais_para",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "artigos_blocks_saiba_mais" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar,
  	"texto" varchar NOT NULL,
  	"link_rotulo" varchar,
  	"link_url" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "artigos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"publicado" boolean DEFAULT false,
  	"autor" varchar DEFAULT 'Lidriel' NOT NULL,
  	"resumo" varchar NOT NULL,
  	"eixo" "enum_artigos_eixo" NOT NULL,
  	"tempo_leitura_minutos" numeric NOT NULL,
  	"revisado_em" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "ajuda_primeiros_passos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL
  );
  
  CREATE TABLE "ajuda_lembretes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL
  );
  
  CREATE TABLE "ajuda_canais" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"contato" varchar NOT NULL,
  	"descricao" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "ajuda" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"titulo" varchar DEFAULT 'Precisa de ajuda agora?' NOT NULL,
  	"texto" varchar NOT NULL,
  	"nota" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "sobre_paragrafos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"texto" varchar NOT NULL
  );
  
  CREATE TABLE "sobre_principios" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"titulo" varchar NOT NULL,
  	"texto" varchar NOT NULL
  );
  
  CREATE TABLE "sobre" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"aviso" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "duvidas_itens" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"pergunta" varchar NOT NULL,
  	"resposta" varchar NOT NULL
  );
  
  CREATE TABLE "duvidas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "artigos_id" integer;
  ALTER TABLE "artigos_topicos" ADD CONSTRAINT "artigos_topicos_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_fontes" ADD CONSTRAINT "artigos_fontes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_paragrafo_para" ADD CONSTRAINT "artigos_blocks_paragrafo_para_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artigos_blocks_paragrafo"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_paragrafo" ADD CONSTRAINT "artigos_blocks_paragrafo_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_faca_agora_itens" ADD CONSTRAINT "artigos_blocks_faca_agora_itens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos_blocks_faca_agora"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_faca_agora_para" ADD CONSTRAINT "artigos_blocks_faca_agora_para_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artigos_blocks_faca_agora"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_faca_agora" ADD CONSTRAINT "artigos_blocks_faca_agora_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_atencao_para" ADD CONSTRAINT "artigos_blocks_atencao_para_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artigos_blocks_atencao"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_atencao" ADD CONSTRAINT "artigos_blocks_atencao_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_saiba_mais_para" ADD CONSTRAINT "artigos_blocks_saiba_mais_para_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."artigos_blocks_saiba_mais"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "artigos_blocks_saiba_mais" ADD CONSTRAINT "artigos_blocks_saiba_mais_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ajuda_primeiros_passos" ADD CONSTRAINT "ajuda_primeiros_passos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ajuda"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ajuda_lembretes" ADD CONSTRAINT "ajuda_lembretes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ajuda"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "ajuda_canais" ADD CONSTRAINT "ajuda_canais_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."ajuda"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sobre_paragrafos" ADD CONSTRAINT "sobre_paragrafos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sobre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "sobre_principios" ADD CONSTRAINT "sobre_principios_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."sobre"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "duvidas_itens" ADD CONSTRAINT "duvidas_itens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."duvidas"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "artigos_topicos_order_idx" ON "artigos_topicos" USING btree ("order");
  CREATE INDEX "artigos_topicos_parent_idx" ON "artigos_topicos" USING btree ("parent_id");
  CREATE INDEX "artigos_fontes_order_idx" ON "artigos_fontes" USING btree ("_order");
  CREATE INDEX "artigos_fontes_parent_id_idx" ON "artigos_fontes" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_paragrafo_para_order_idx" ON "artigos_blocks_paragrafo_para" USING btree ("order");
  CREATE INDEX "artigos_blocks_paragrafo_para_parent_idx" ON "artigos_blocks_paragrafo_para" USING btree ("parent_id");
  CREATE INDEX "artigos_blocks_paragrafo_order_idx" ON "artigos_blocks_paragrafo" USING btree ("_order");
  CREATE INDEX "artigos_blocks_paragrafo_parent_id_idx" ON "artigos_blocks_paragrafo" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_paragrafo_path_idx" ON "artigos_blocks_paragrafo" USING btree ("_path");
  CREATE INDEX "artigos_blocks_faca_agora_itens_order_idx" ON "artigos_blocks_faca_agora_itens" USING btree ("_order");
  CREATE INDEX "artigos_blocks_faca_agora_itens_parent_id_idx" ON "artigos_blocks_faca_agora_itens" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_faca_agora_para_order_idx" ON "artigos_blocks_faca_agora_para" USING btree ("order");
  CREATE INDEX "artigos_blocks_faca_agora_para_parent_idx" ON "artigos_blocks_faca_agora_para" USING btree ("parent_id");
  CREATE INDEX "artigos_blocks_faca_agora_order_idx" ON "artigos_blocks_faca_agora" USING btree ("_order");
  CREATE INDEX "artigos_blocks_faca_agora_parent_id_idx" ON "artigos_blocks_faca_agora" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_faca_agora_path_idx" ON "artigos_blocks_faca_agora" USING btree ("_path");
  CREATE INDEX "artigos_blocks_atencao_para_order_idx" ON "artigos_blocks_atencao_para" USING btree ("order");
  CREATE INDEX "artigos_blocks_atencao_para_parent_idx" ON "artigos_blocks_atencao_para" USING btree ("parent_id");
  CREATE INDEX "artigos_blocks_atencao_order_idx" ON "artigos_blocks_atencao" USING btree ("_order");
  CREATE INDEX "artigos_blocks_atencao_parent_id_idx" ON "artigos_blocks_atencao" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_atencao_path_idx" ON "artigos_blocks_atencao" USING btree ("_path");
  CREATE INDEX "artigos_blocks_saiba_mais_para_order_idx" ON "artigos_blocks_saiba_mais_para" USING btree ("order");
  CREATE INDEX "artigos_blocks_saiba_mais_para_parent_idx" ON "artigos_blocks_saiba_mais_para" USING btree ("parent_id");
  CREATE INDEX "artigos_blocks_saiba_mais_order_idx" ON "artigos_blocks_saiba_mais" USING btree ("_order");
  CREATE INDEX "artigos_blocks_saiba_mais_parent_id_idx" ON "artigos_blocks_saiba_mais" USING btree ("_parent_id");
  CREATE INDEX "artigos_blocks_saiba_mais_path_idx" ON "artigos_blocks_saiba_mais" USING btree ("_path");
  CREATE UNIQUE INDEX "artigos_slug_idx" ON "artigos" USING btree ("slug");
  CREATE INDEX "artigos_publicado_idx" ON "artigos" USING btree ("publicado");
  CREATE INDEX "artigos_updated_at_idx" ON "artigos" USING btree ("updated_at");
  CREATE INDEX "artigos_created_at_idx" ON "artigos" USING btree ("created_at");
  CREATE INDEX "ajuda_primeiros_passos_order_idx" ON "ajuda_primeiros_passos" USING btree ("_order");
  CREATE INDEX "ajuda_primeiros_passos_parent_id_idx" ON "ajuda_primeiros_passos" USING btree ("_parent_id");
  CREATE INDEX "ajuda_lembretes_order_idx" ON "ajuda_lembretes" USING btree ("_order");
  CREATE INDEX "ajuda_lembretes_parent_id_idx" ON "ajuda_lembretes" USING btree ("_parent_id");
  CREATE INDEX "ajuda_canais_order_idx" ON "ajuda_canais" USING btree ("_order");
  CREATE INDEX "ajuda_canais_parent_id_idx" ON "ajuda_canais" USING btree ("_parent_id");
  CREATE INDEX "sobre_paragrafos_order_idx" ON "sobre_paragrafos" USING btree ("_order");
  CREATE INDEX "sobre_paragrafos_parent_id_idx" ON "sobre_paragrafos" USING btree ("_parent_id");
  CREATE INDEX "sobre_principios_order_idx" ON "sobre_principios" USING btree ("_order");
  CREATE INDEX "sobre_principios_parent_id_idx" ON "sobre_principios" USING btree ("_parent_id");
  CREATE INDEX "duvidas_itens_order_idx" ON "duvidas_itens" USING btree ("_order");
  CREATE INDEX "duvidas_itens_parent_id_idx" ON "duvidas_itens" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_artigos_fk" FOREIGN KEY ("artigos_id") REFERENCES "public"."artigos"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_artigos_id_idx" ON "payload_locked_documents_rels" USING btree ("artigos_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "artigos_topicos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_fontes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_paragrafo_para" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_paragrafo" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_faca_agora_itens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_faca_agora_para" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_faca_agora" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_atencao_para" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_atencao" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_saiba_mais_para" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos_blocks_saiba_mais" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "artigos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ajuda_primeiros_passos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ajuda_lembretes" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ajuda_canais" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "ajuda" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sobre_paragrafos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sobre_principios" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "sobre" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "duvidas_itens" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "duvidas" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "artigos_topicos" CASCADE;
  DROP TABLE "artigos_fontes" CASCADE;
  DROP TABLE "artigos_blocks_paragrafo_para" CASCADE;
  DROP TABLE "artigos_blocks_paragrafo" CASCADE;
  DROP TABLE "artigos_blocks_faca_agora_itens" CASCADE;
  DROP TABLE "artigos_blocks_faca_agora_para" CASCADE;
  DROP TABLE "artigos_blocks_faca_agora" CASCADE;
  DROP TABLE "artigos_blocks_atencao_para" CASCADE;
  DROP TABLE "artigos_blocks_atencao" CASCADE;
  DROP TABLE "artigos_blocks_saiba_mais_para" CASCADE;
  DROP TABLE "artigos_blocks_saiba_mais" CASCADE;
  DROP TABLE "artigos" CASCADE;
  DROP TABLE "ajuda_primeiros_passos" CASCADE;
  DROP TABLE "ajuda_lembretes" CASCADE;
  DROP TABLE "ajuda_canais" CASCADE;
  DROP TABLE "ajuda" CASCADE;
  DROP TABLE "sobre_paragrafos" CASCADE;
  DROP TABLE "sobre_principios" CASCADE;
  DROP TABLE "sobre" CASCADE;
  DROP TABLE "duvidas_itens" CASCADE;
  DROP TABLE "duvidas" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_artigos_fk";
  
  DROP INDEX "payload_locked_documents_rels_artigos_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "artigos_id";
  DROP TYPE "public"."enum_artigos_topicos";
  DROP TYPE "public"."enum_artigos_blocks_paragrafo_para";
  DROP TYPE "public"."enum_artigos_blocks_faca_agora_para";
  DROP TYPE "public"."enum_artigos_blocks_atencao_para";
  DROP TYPE "public"."enum_artigos_blocks_saiba_mais_para";
  DROP TYPE "public"."enum_artigos_eixo";`)
}
