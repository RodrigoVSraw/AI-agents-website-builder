
# PCista Guider — Sistema Multiagente de IA

> Orquestração de agentes de IA para planejar, construir e revisar automaticamente uma aplicação web interativa.

Este projeto implementa um fluxo automatizado em Python com três agentes de Inteligência Artificial (**Coordenador**, **Fullstack** e **QA/Cibersegurança**) utilizando a API do Google Gemini. A equipe trabalha em rodadas iterativas para gerar o **PCista Guider**, um site local voltado a usuários que desejam montar, avaliar ou otimizar seus computadores.

## Funcionalidades

- **Fluxo Multiagente em Rodadas:** O Coordenador organiza os requisitos, o Fullstack gera o código estruturado em JSON (validado via Pydantic) e o QA/Cibersegurança realiza revisão estática de segurança, acessibilidade e responsividade.
- **Geração Automática de Arquivos e Logs:** Cria toda a estrutura do site em `saida/site/` e registra o histórico completo das interações em `saida/log_execucao.txt`, `plano_tarefas.txt`, `resumo_implementacao.txt` e `parecer_qa.txt`.
- **Aplicação Web "PCista Guider":**
  - **Montar PC:** Sugestão de build baseada em objetivo, orçamento e preferência de marca.
  - **Avaliar Build:** Análise de configurações para diferentes perfis de uso (games e trabalho).
  - **Guia de Otimização:** Orientações seguras de desempenho e formulário interativo de dúvidas.
  - **Contato Simulado:** Formulário com validação de campos obrigatórios, formato de e-mail e aviso de envio simulado.

### 📸 Demonstração Visual

<img width="1870" height="920" alt="Screenshot (28)" src="https://github.com/user-attachments/assets/3705e881-fb7c-4458-b7a9-e94c81dd6838" />

<img width="1870" height="965" alt="Screenshot (29)" src="https://github.com/user-attachments/assets/260db48e-582c-45d9-8395-4595f539822e" />

## 🛠️ Tecnologias Utilizadas

**Front-end (gerado pelos agentes):**
- HTML5 semântico e acessível
- CSS3 (layout responsivo e animações)
- JavaScript (interatividade e validação local)

**Back-end / Automação:**
- Python 3
- Google GenAI SDK (`google-genai`)
- Pydantic (validação de saída estruturada em JSON)
- `python-dotenv` (gerenciamento de variáveis de ambiente)

## ⚙️ Como rodar o projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/RodrigoVSraw/SEU-REPOSITORIO.git
   cd SEU-REPOSITORIO
   ```

2. **Crie e ative o ambiente virtual:**
   ```bash
   python -m venv .venv
   # Windows:
   .\.venv\Scripts\activate
   # Linux/macOS:
   source .venv/bin/activate
   ```

3. **Instale as dependências:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure as variáveis de ambiente:**
   Cole sua chave API do [Google AI Studio](https://aistudio.google.com) no arquivo `config.env`:
   ```env
   API_KEY=sua_chave_aqui
   MODELO=gemini-2.5-flash
   MAX_RODADAS=4
   ```

5. **Execute o fluxo de agentes:**
   ```bash
   python main.py
   ```

6. **Visualize o site gerado:**
   Abra o arquivo `saida/site/index.html` diretamente no navegador (ou via Live Server / PyCharm).

---

***Para se aprofundar mais no projeto leia a `documentacao.md`, e os logs em `.txt` que estão localizados na pasta `saida`***.

## 👨‍💻 Desenvolvedor

**Rodrigo Raw**
- Desenvolvimento Full-stack (Front-end, Back-end e Integração com IA)
- GitHub: [@RodrigoVSraw](https://github.com/RodrigoVSraw)

---
*Projeto desenvolvido de forma independente para aprimoramento de habilidades.*
