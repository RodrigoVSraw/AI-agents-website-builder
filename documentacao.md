# Projeto "PCista Guider" - P2 Inteligência Artificial

## Resumo de objetivos:

O objetivo principal deste projeto é a criação de um fluxo de trabalho entre agentes de IA, para a construção de uma Aplicação Web simples e interativa, na qual tem como intuito guiar pessoas interessadas em montar, avaliar e ou otimizar seu PC.

---

## Fluxo de Trabalho:
O site é construido por 3 agentes de IA (Coordenador, Fullstack e QA/Cibersegurança),  na qual cada um tem um papel, na construção correta e detalhada do site, a fim de alinhar o projeto com o escopo de objetivos entregue a eles.

O fluxo de trabalho é dividido em rodadas de construção:

Pedido -> Coordenador -> Fullstack -> Coordenador -> QA/Cibersegurança (Aprova ou Reprova o site) -> Coordenador(Se reprovado pelo QA continua para a próxima rodada, caso o contrário conclui a aplicação).



## Divisão de papeis e explicação dos prompts

- ***Coordenador:*** recebe o prompt principal de requisitos (PEDIDO), e coordena a operação de trabalho enviando os requisitos para o **Full Stack** tanto do **"Pedido"**, quanto os feitos pelo **QA**, de maneira que a construção da aplicação fique organizada e alinhada com o escopo do projeto. Também é a ponte de comunicação entre todos os agentes, definindo regras de trabalho.
- ***Full Stack:*** recebe as orientações através do **Coordenador**, fazendo a construção inicial, ou correção do código pedido. Escreve em Json dentro de um objeto com atributos definidos, pela entrega do projeto **P2**.
- ***QA/Cibersegurança:*** recebe e análisa o código feito pelo **Full Stack**, a fim de fazer revisão estática do código  definida no prompt. Após o fim das análises decide se o código está bom ou precisa ser refeito, indicando com **APROVADO**, ou **REPROVADO** ao final de sua resposta.

---

## Código

### main.py (Inicio)
````python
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

# Definição dos Moldes para o Fullstack
class Arquivo(BaseModel):
    caminho: str
    codigo: str

class RespostaFullstack(BaseModel):
    Titulo: str
    Modificacoes: str
    ExplicacaoImplementacao: str
    ArquivosModificados: list[Arquivo]

# Carregamento do .env
load_dotenv("config.env")
API_KEY = os.getenv("API_KEY")
MODELO = os.getenv("MODELO", "gemini-2.5-flash")
MAX_RODADAS = int(os.getenv("MAX_RODADAS", 4))

# Conexão com API
client = genai.Client(
    api_key=API_KEY,
    http_options=types.HttpOptions(api_version="v1beta")
                      )
os.makedirs("saida/site", exist_ok=True)
````
Nesta primeira parte do código são importadas as bibliotecas necessárias, e os prompts feitos no "prompts.py". As classes Arquivo e RespostaFullstack servem como molde para a construção da resposta do Fullstack.

Após isso o arquivo .env e a API usada ***"Gemini"*** são carregadas com suas especificações, por fim é criado o diretório onde o site será feito.

---
### main.py(Métodos)
`````python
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
`````
O método chamar_agente recebe **"instrução"**, que diz quem é o agente (Coordenador, Fullstack ou QA), **mensagem** é o requisito do momento.

**Ex:** 
- *"Primeira iteração"* instrucao=Coordenador, mensagem=Pedido -> resposta do Coordenador de acordo com o Pedido.
- *"Segunda iteração"* instrucao=Fullstack, mensagem=resposta_coordenador -> resposta Fullstack de acordo com a resposta do Coordenador.

````python
def executar_equipe():
    open('saida/log_execucao.txt', 'w', encoding="utf-8").close()
    
    # Envio do pedido ao Coordenador, e inicio do fluxo de requisitos entre agentes
    registrar_log("Coordenador: pedido recebido. Organizando os requisitos...")
    plano = chamar_agente(INSTRUCAO_COORDENADOR, PROMPT_PRINCIPAL)
    with open("saida/plano_tarefas.txt", "w", encoding="utf-8") as f:
        f.write(plano)

    codigo_atual = ""
    parecer_qa = ""
    
    # Loop de RODADAS do fluxo de agentes
    for rodada in range(1, MAX_RODADAS + 1):
        registrar_log(f"Rodada: {rodada} DE {MAX_RODADAS}")

        # Construção inicial do pedido
        if rodada == 1: 
            registrar_log("Coordenador -> Fullstack: construir a aplicação.")
            msg_fullstack = f"Pedido:\n{PROMPT_PRINCIPAL}\n\nPlano:\n{plano}"
        else:
            registrar_log("Coordenador -> Fullstack: corrigir problemas apontados pelo QA.")
            msg_fullstack = f"Código atual:\n{codigo_atual}\n\nApontamentos do QA:\n{parecer_qa}"

        # Atualização do Fullstack de acordo com parecer_qa
        resposta_fs = chamar_agente(INSTRUCAO_FULLSTACK, msg_fullstack, modo_json=True)
        dados_fs = json.loads(resposta_fs)

        salvar_site(dados_fs["ArquivosModificados"])
        codigo_atual = json.dumps(dados_fs["ArquivosModificados"], ensure_ascii=False)

        with open("saida/resumo_implementacao.txt", "w", encoding="utf-8") as f:
            f.write(f"Título: {dados_fs['Titulo']}\n\n")
            f.write(f"Modificações:\n{dados_fs['Modificacoes']}\n")
            f.write(f"Explicação:\n{dados_fs['ExplicacaoImplementacao']}\n")

        registrar_log(f"Fullstack: {dados_fs['Titulo']}. Encaminhando ao Coordenador.")

        # Análise QA
        registrar_log("Coordenador -> QA/Cibersegurança: revisar o código produzido.")
        msg_qa = f"Pedido original:\n{PROMPT_PRINCIPAL}\n\nCódigo gerado:\n{codigo_atual}"
        parecer_qa = chamar_agente(INSTRUCAO_QA, msg_qa)

        with open("saida/parecer_qa.txt", "w", encoding="utf-8") as f:
            f.write(parecer_qa)
        registrar_log(f"QA/Cibersegurança:\n{parecer_qa}")

        # Decisão do Coordenador
        if "STATUS: APROVADO" in parecer_qa:
            registrar_log("Coordenador: aplicação aprovada. Trabalho concluído!")
            break
        elif rodada == MAX_RODADAS:
            registrar_log("Coordenador: limite de rodadas atingido. Pendências registradas no parecer.")

if __name__ == "__main__":
    executar_equipe()
````
Esse é o método coração do **main.py**, ele é responsável por controlar o loop de interação entre os agentes de IA, chamando métodos de log e agentes, para que a construção do site seja feita.

---

## Prompts

````python
PROMPT_PRINCIPAL = """
Desenvolva uma aplicação web em português chamada 'PCista Guider', voltada a usuários que desejam montar, avaliar ou otimizar seus computadores, com design moderno e animações modernas, sendo compatível com o tema e atraente para o público desse tipo de site, implementando formas de acessibilidade.
Estrutura de pastas obrigatória: 'index.html' na raiz, páginas secundárias em 'html/', estilos em 'css/' e scripts em 'javascript/'.
Menu de navegação com 3 áreas principais:
1. Montar PC: ajuda o usuário a escolher peças conforme objetivo e orçamento, exibindo dicas, o usuário ira preencher os campos com o objetivo dele, separado em Orçamento, objetivo, e marca. Após preenchimento a página ira sugerir a build de acordo com o objetivo x orçamento do usuário.
2. Avaliar Build: permite avaliar um PC desejado ou possuído, gerando um relatório para áreas como games e trabalho, o relatório deverá ser mostrado em um campo abaixo.
3. Guia de Otimização: orientações seguras de configuração de software para melhorar a performance sem danificar peças, além das dicas básicas o usuário podera preencher um formulário dizendo o que ele quer fazer, por exemplo overclocks, compatibilidade de softwares, e otimizações em componentes.
Inclua um formulário de contato (nome, e-mail, assunto, mensagem e botão enviar) com validação de campos obrigatórios e formato de e-mail, exibindo aviso claro de que o envio é simulado.
Requisitos: layout responsivo (celular e computador), navegação por teclado com foco visível, títulos organizados, rótulos nos campos e textos alternativos em imagens.
Restrições: sem login, sem banco de dados, sem envio real de e-mail; deve funcionar localmente apenas abrindo o index.html.
"""
````
Este é o prompt principal ***"PEDIDO"***, na qual inclui definição e objetivos do projeto, a estrutura de construção da Aplicação Web e a divisão de páginas dividida em 3 áreas bem definidas. O prompt foi feito dessa maneira para que a interpretação de objetivos fosse clara e bem dividida, ao seguir etapas há menos chance do agente se confundir e misturar páginas e requisitos. A primeira etapa serve para dar contexto do projeto, a segunda é só definição estrutural, a terceira é a definição das áreas, para que sejam feitas de maneira isoladas e a última etapa e a definição dos requisitos principais, e o que deve ser evitado.

---

## Instalação de Dependências e Configuração de Ambiente

### 1. Execute o seguinte comando no terminal para instalar as dependências necessárias:
````commandline
pip install -r requirements.txt
````

### 2. Entre no site do [https://aistudio.google.com](https://aistudio.google.com), entre em Dashboard -> Chaves de API -> Criar Chave de API
![img.png](img.png)

### 3. Após gerada, cole a chave API na área indicada dentro do arquivo config.env, e configure o modelo e o número de rodadas desejado.

### 4. Por fim execute o projeto main.py para iniciar o fluxo de agentes.

---

## Modo de uso

Abrir arquivo "index.html" no caminho /saida/site/index.html, no **VSCode** utilizar LiveServer para a visualização das páginas, já no Pycharm clique com o botão direito do mouse no arquivo index e selecione Open in -> Browser.

---

## Relatórios

### Resultados: 
O fluxo de agentes de IA para a criação de uma Aplicação Web pode ser considerado um sucesso. Todas os requisitos foram cumpridos dentro do possível, e o fluxo de agentes funcionou de maneira esperada. A partir do registro de Logs /saida/log_execucao.txt é possível verificar a veracidade do relatado. 

### Problemas:
Os problemas mais comuns encontrados foram de segurança e responsividade, como é possível ver na analise do agente QA/Cibersegurança armazenade em /saida/parecer_qa.txt.

### Testes e limitações:
Os testes feitos foram sessões do mesmo fluxo, a fim de analisar o comportamento dos agentes e realizar ajustes de prompt, corrigir erros de código e deixar a interpretação dos requisitos mais precisa.

As limitações principais do fluxo são as simulações de Rodadas, que tem funcionamento extremamente limitado devido ao grande uso de tokens, fazendo com que o limite de Cota da API gratuita seja atingido rapidamente.

### Alterações manuais após geração:
Não houve nenhum tipo de alteração manual do código gerado pelo fluxo de agentes. As alterações manuais foram feitas exclusivamente no código main.py e prompts.py após a geração de código, para corrigir problemas.

### Observações:
Após testes com modelos gemini mais recentes, os resultados foram mais satifatórios, os erros foram minímos e o uso de tokens foi reduzido drasticamente. É Sugerido que seja escolhido modelos mais recentes, como o modelo base em config.env gemini-4-hydrogen.
