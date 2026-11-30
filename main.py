import os
import json
from pydantic import BaseModel
from dotenv import load_dotenv
from google import genai
from google.genai import types
from prompts import (
    PROMPT_PRINCIPAL,
    INSTRUCAO_COORDENADOR,
    INSTRUCAO_FULLSTACK,
    INSTRUCAO_QA,
)

class Arquivo(BaseModel):
    caminho: str
    codigo: str

class RespostaFullstack(BaseModel):
    Titulo: str
    Modificacoes: str
    ExplicacaoImplementacao: str
    ArquivosModificados: list[Arquivo]

load_dotenv("config.env")
API_KEY = os.getenv("API_KEY")
MODELO = os.getenv("MODELO", "gemini-2.5-flash")
MAX_RODADAS = int(os.getenv("MAX_RODADAS", 4))

client = genai.Client(
    api_key=API_KEY,
    http_options=types.HttpOptions(api_version="v1beta")
                      )
os.makedirs("saida/site", exist_ok=True)


def registrar_log(texto):
    print(texto)
    with open("saida/log_execucao.txt", "a", encoding="utf-8") as f:
        f.write(texto + "\n")


def chamar_agente(instrucao, mensagem, modo_json=False):
    config = types.GenerateContentConfig(
        system_instruction=instrucao,
        response_mime_type="application/json" if modo_json else "text/plain",
        response_schema=RespostaFullstack if modo_json else None,
    )
    resposta = client.models.generate_content(
        model=MODELO,
        contents=mensagem,
        config=config,
    )
    if not resposta.text:
        return "STATUS: REPROVADO\nErro: o agente não retornou texto nesta rodada."
    return resposta.text


def salvar_site(arquivos_lista):
    for arq in arquivos_lista:
        caminho_completo = os.path.join("saida/site", arq["caminho"])
        os.makedirs(os.path.dirname(caminho_completo), exist_ok=True)
        with open(caminho_completo, "w", encoding="utf-8") as f:
            f.write(arq["codigo"])


def executar_equipe():
    open('saida/log_execucao.txt', 'w', encoding="utf-8").close()

    registrar_log("Coordenador: pedido recebido. Organizando os requisitos...")
    plano = chamar_agente(INSTRUCAO_COORDENADOR, PROMPT_PRINCIPAL)
    with open("saida/plano_tarefas.txt", "w", encoding="utf-8") as f:
        f.write(plano)

    codigo_atual = ""
    parecer_qa = ""

    for rodada in range(1, MAX_RODADAS + 1):
        registrar_log(f"Rodada: {rodada} DE {MAX_RODADAS}")


        if rodada == 1:
            registrar_log("Coordenador -> Fullstack: construir a aplicação.")
            msg_fullstack = f"Pedido:\n{PROMPT_PRINCIPAL}\n\nPlano:\n{plano}"
        else:
            registrar_log("Coordenador -> Fullstack: corrigir problemas apontados pelo QA.")
            msg_fullstack = f"Código atual:\n{codigo_atual}\n\nApontamentos do QA:\n{parecer_qa}"

        resposta_fs = chamar_agente(INSTRUCAO_FULLSTACK, msg_fullstack, modo_json=True)
        dados_fs = json.loads(resposta_fs)

        salvar_site(dados_fs["ArquivosModificados"])
        codigo_atual = json.dumps(dados_fs["ArquivosModificados"], ensure_ascii=False)

        with open("saida/resumo_implementacao.txt", "w", encoding="utf-8") as f:
            f.write(f"Título: {dados_fs['Titulo']}\n\n")
            f.write(f"Modificações:\n{dados_fs['Modificacoes']}\n")
            f.write(f"Explicação:\n{dados_fs['ExplicacaoImplementacao']}\n")

        registrar_log(f"Fullstack: {dados_fs['Titulo']}. Encaminhando ao Coordenador.")

        registrar_log("Coordenador -> QA/Cibersegurança: revisar o código produzido.")
        msg_qa = f"Pedido original:\n{PROMPT_PRINCIPAL}\n\nCódigo gerado:\n{codigo_atual}"
        parecer_qa = chamar_agente(INSTRUCAO_QA, msg_qa)

        with open("saida/parecer_qa.txt", "w", encoding="utf-8") as f:
            f.write(parecer_qa)
        registrar_log(f"QA/Cibersegurança:\n{parecer_qa}")


        if "STATUS: APROVADO" in parecer_qa:
            registrar_log("Coordenador: aplicação aprovada. Trabalho concluído!")
            break
        elif rodada == MAX_RODADAS:
            registrar_log("Coordenador: limite de rodadas atingido. Pendências registradas no parecer.")

if __name__ == "__main__":
    executar_equipe()