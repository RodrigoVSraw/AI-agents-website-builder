(function () {
  "use strict";

  function generateOptimizationGuide(categoria, componente, sistema, detalhe) {
    var osLabels = {
      win11: "Windows 11",
      win10: "Windows 10",
      linux: "Linux"
    };

    var compLabels = {
      cpu: "Processador (CPU)",
      gpu: "Placa de Vídeo (GPU)",
      ram: "Memória RAM",
      ssd: "SSD / Armazenamento",
      sistema: "Sistema Operacional e Softwares"
    };

    var plan = {
      tag: "",
      titulo: "",
      riscoTexto: "",
      riscoClasse: "safe",
      resumo: "",
      alertas: [],
      passos: [],
      ferramentas: []
    };

    if (categoria === "overclock") {
      plan.tag = "Ajuste de Clock e Energia";
      plan.titulo = "Guia Seguro de Overclock / Undervolt — " + compLabels[componente];
      plan.riscoTexto = "Atenção moderada — Respeite limites térmicos";
      plan.riscoClasse = "caution";
      plan.resumo =
        "Em hardware moderno, ajustes manuais agressivos de voltagem raramente compensam o desgaste. Priorize recursos automáticos de fábrica ou undervolt leve para ganhar eficiência com temperaturas menores.";
      plan.alertas = [
        "Nunca ultrapasse limites seguros de tensão recomendados pelo fabricante (evite sobretensão manual sem experiência).",
        "Interrompa o teste imediatamente se a CPU ou GPU atingir temperaturas críticas (acima de 90 °C contínuos) ou se o sistema reiniciar.",
        "Não faça overclock sem fonte confiável com folga energética e refrigeração adequada."
      ];

      if (componente === "cpu") {
        plan.passos = [
          "Registre temperatura e pontuação padrão com um teste de referência (ex.: Cinebench) antes de mudar qualquer ajuste.",
          "Em processadores AMD Ryzen compatíveis, ative o PBO (Precision Boost Overdrive) em modo seguro ou utilize Curve Optimizer negativo suave (-10 a -15) para reduzir calor e manter clocks altos.",
          "Em Intel, verifique na BIOS se os limites de energia (PL1/PL2) não estão excessivos para o seu cooler antes de tentar qualquer multiplicador.",
          "Teste estabilidade por 15 a 30 minutos monitorando todas as temperaturas e frequências."
        ];
        plan.ferramentas = ["HWiNFO64 (monitoramento de sensores)", "AMD Ryzen Master / Intel XTU (apenas visualização ou testes graduais)", "Cinebench (referência de estabilidade e ganho)"];
      } else if (componente === "gpu") {
        plan.passos = [
          "Atualize o driver oficial da placa de vídeo e configure uma curva de ventoinhas equilibrada para evitar superaquecimento.",
          "Em vez de aumentar voltagem no máximo, experimente um leve undervolt (reduzir tensão mantendo o clock padrão) para reduzir ruído e evitar thermal throttling.",
          "Caso ajuste clock de núcleo (+50 a +100 MHz) ou memória, faça incrementos pequenos e teste em jogos reais."
        ];
        plan.ferramentas = ["MSI Afterburner (ajuste de curva de ventoinha e undervolt)", "Software oficial AMD Adrenalin ou NVIDIA App", "3DMark / jogos pesados para validação"];
      } else if (componente === "ram") {
        plan.passos = [
          "Entre na BIOS e ative primeiro o perfil certificado XMP (Intel) ou EXPO/DOCP (AMD) — é a forma mais segura de usar a frequência anunciada.",
          "Evite subir voltagem DRAM além de 1.35V–1.40V sem ventilação adequada e conhecimento específico do chip de memória.",
          "Após ativar o perfil, execute um teste de memória para garantir zero erros silenciosos que corrompem arquivos."
        ];
        plan.ferramentas = ["MemTest86 ou Diagnóstico de Memória do Windows", "CPU-Z (aba Memory para confirmar Dual-Channel e frequência real)"];
      } else {
        plan.passos = [
          "Para SSDs e Sistema, não existe overclock seguro: foque em manter firmware atualizado, modo AHCI/NVMe ativo e boa ventilação sobre o slot M.2.",
          "Verifique se o Resizable BAR / Smart Access Memory está habilitado na BIOS para melhor comunicação entre CPU e GPU."
        ];
        plan.ferramentas = ["CrystalDiskInfo (saúde e temperatura do SSD)", "GPU-Z (verificar se Resizable BAR está ativo)"];
      }
    } else if (categoria === "compatibilidade") {
      plan.tag = "Compatibilidade e Drivers";
      plan.titulo = "Verificação de Compatibilidade — " + osLabels[sistema];
      plan.riscoTexto = "Baixo risco — Prevenção de conflitos";
      plan.riscoClasse = "safe";
      plan.resumo =
        "Grande parte de travamentos, quedas de FPS e fechamentos inesperados vem de conflitos entre drivers antigos, bibliotecas ausentes ou configurações incompatíveis no " + osLabels[sistema] + ".";
      plan.alertas = [
        "Crie um Ponto de Restauração do sistema antes de remover ou reinstalar drivers principais.",
        "Evite misturar múltiplos softwares de controle RGB e monitoramento simultaneamente, pois competem pelos mesmos sensores."
      ];
      plan.passos = [
        "Ao trocar de placa de vídeo (especialmente entre AMD e NVIDIA), faça uma instalação limpa usando o Display Driver Uninstaller (DDU) em Modo de Segurança.",
        "Mantenha atualizados os pacotes essenciais: Microsoft Visual C++ Redistributable, DirectX e driver de chipset da placa-mãe.",
        "Confirme se o jogo ou software exige TPM 2.0 e Secure Boot ativados (comum em anti-cheats modernos no Windows 11).",
        "No " + osLabels[sistema] + ", verifique os requisitos mínimos de versão do sistema operacional e API gráfica (DirectX 12, Vulkan ou OpenGL)."
      ];
      plan.ferramentas = [
        "Display Driver Uninstaller (DDU) para limpeza de driver de vídeo",
        "Sites oficiais da placa-mãe, AMD, NVIDIA e Intel",
        sistema === "linux" ? "ProtonDB e drivers Mesa/NVIDIA proprietários atualizados" : "Windows Update + Microsoft Store (extensões de sistema)"
      ];
    } else {
      plan.tag = "Otimização de Software e Componentes";
      plan.titulo = "Otimização Segura em " + compLabels[componente] + " (" + osLabels[sistema] + ")";
      plan.riscoTexto = "Seguro e Reversível";
      plan.riscoClasse = "safe";
      plan.resumo =
        "Estes ajustes melhoram responsividade, reduzem consumo desnecessário em segundo plano e preservam a vida útil de " + compLabels[componente].toLowerCase() + ".";
      plan.alertas = [
        "Não utilize scripts desconhecidos que desativam Windows Defender, Windows Update ou serviços centrais do sistema.",
        "Qualquer alteração deve ser testada uma por vez para facilitar reverter caso algo não agrade."
      ];

      if (componente === "ssd") {
        plan.passos = [
          "Mantenha pelo menos 15% a 20% da capacidade livre para preservar o desempenho de escrita e o nivelamento de desgaste.",
          "Garanta que a função TRIM esteja ativa (no Windows, ocorre automaticamente na otimização semanal de unidade).",
          "Atualize o firmware do SSD usando exclusivamente o utilitário oficial do fabricante (Samsung Magician, WD Dashboard, Kingston SSD Manager, etc.)."
        ];
        plan.ferramentas = ["CrystalDiskInfo", "Software oficial do fabricante do SSD"];
      } else if (componente === "ram") {
        plan.passos = [
          "Confirme no BIOS/sistema que o perfil XMP/EXPO está ativo e que a memória opera em Dual-Channel.",
          "Reduza aplicativos abertos na inicialização (navegadores, launchers extras e atualizadores) para liberar memória física antes de jogar ou trabalhar.",
          "Mantenha o arquivo de paginação (memória virtual) gerenciado automaticamente pelo sistema para evitar fechamentos por falta de RAM."
        ];
        plan.ferramentas = ["Gerenciador de Tarefas (aba Desempenho e Inicializar)", "CPU-Z"];
      } else if (componente === "gpu") {
        plan.passos = [
          "Ative o Agendamento de GPU Acelerado por Hardware (HAGS) quando indicado para sua versão do sistema e teste a estabilidade em jogos.",
          "Prefira tecnologias de upscaling nativas nos jogos (DLSS, FSR ou XeSS em modo Qualidade) em vez de reduzir texturas drasticamente.",
          "Limite o FPS ao máximo suportado pelo seu monitor em jogos single-player para reduzir calor e ruído sem perda visual."
        ];
        plan.ferramentas = ["Painel NVIDIA / AMD Software: Adrenalin Edition", "MSI Afterburner / RivaTuner (apenas para monitoramento e limite de FPS)"];
      } else if (componente === "cpu") {
        plan.passos = [
          "Instale o driver oficial mais recente do chipset da placa-mãe para que o agendador do sistema distribua tarefas corretamente entre os núcleos.",
          "Use o plano de energia Equilibrado (Windows 11/10) em desktops modernos para permitir boost dinâmico sem manter voltagem alta ociosa.",
          "Limpe fisicamente poeira de coolers e verifique se a pasta térmica tem mais de 2–3 anos caso note picos de temperatura."
        ];
        plan.ferramentas = ["HWiNFO64", "Gerenciador de Tarefas / Monitor de Recursos"];
      } else {
        plan.passos = [
          "Revise os programas de inicialização automática e desative apenas itens de terceiros que você não precisa ao ligar o PC.",
          "Ative o Modo de Jogo nativo do Windows e desative gravações contínuas em segundo plano caso não utilize replay instantâneo.",
          "Agende limpeza de arquivos temporários pelo próprio Sensor de Armazenamento do sistema."
        ];
        plan.ferramentas = ["Configurações nativas do " + osLabels[sistema], "Sensor de Armazenamento / Limpeza de Disco"];
      }
    }

    var lowerDetail = detalhe.toLowerCase();
    if (lowerDetail.indexOf("temperatura") !== -1 || lowerDetail.indexOf("quente") !== -1 || lowerDetail.indexOf("esquenta") !== -1) {
      plan.alertas.unshift("Você mencionou temperatura: verifique primeiro limpeza de filtros de poeira, posição das ventoinhas (entrada frontal / exaustão traseira e superior) e curva de fan antes de alterar qualquer parâmetro de clock.");
    }

    return plan;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("form-otimizar");
    if (!form) return;

    var categoriaEl = document.getElementById("otimizar-categoria");
    var componenteEl = document.getElementById("otimizar-componente");
    var sistemaEl = document.getElementById("otimizar-sistema");
    var detalheEl = document.getElementById("otimizar-detalhe");

    var erroCategoria = document.getElementById("erro-categoria");
    var erroComponente = document.getElementById("erro-componente");
    var erroDetalhe = document.getElementById("erro-detalhe");

    var resultPanel = document.getElementById("resultado-otimizacao");

    document.getElementById("btn-limpar-otimizar").addEventListener("click", function () {
      resultPanel.hidden = true;
      window.PCistaUtils.setFieldError(categoriaEl, erroCategoria, "");
      window.PCistaUtils.setFieldError(componenteEl, erroComponente, "");
      window.PCistaUtils.setFieldError(detalheEl, erroDetalhe, "");
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var categoria = categoriaEl.value;
      var componente = componenteEl.value;
      var sistema = sistemaEl.value;
      var detalhe = detalheEl.value.trim();
      var valid = true;

      if (!categoria) {
        window.PCistaUtils.setFieldError(categoriaEl, erroCategoria, "Selecione o tipo de ação desejada.");
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(categoriaEl, erroCategoria, "");
      }

      if (!componente) {
        window.PCistaUtils.setFieldError(componenteEl, erroComponente, "Selecione o componente ou área alvo.");
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(componenteEl, erroComponente, "");
      }

      if (detalhe.length < 5) {
        window.PCistaUtils.setFieldError(detalheEl, erroDetalhe, "Descreva brevemente o que deseja fazer (mínimo 5 caracteres).");
        valid = false;
      } else {
        window.PCistaUtils.setFieldError(detalheEl, erroDetalhe, "");
      }

      if (!valid) {
        resultPanel.hidden = true;
        return;
      }

      var plan = generateOptimizationGuide(categoria, componente, sistema, detalhe);

      document.getElementById("otimizar-tag").textContent = plan.tag;
      document.getElementById("otimizar-titulo").textContent = plan.titulo;

      var riscoEl = document.getElementById("otimizar-risco");
      riscoEl.textContent = plan.riscoTexto;
      riscoEl.className = "risk-pill " + plan.riscoClasse;

      document.getElementById("otimizar-objetivo-usuario").textContent = "Solicitação informada: \"" + detalhe + "\"";
      document.getElementById("otimizar-resumo").textContent = plan.resumo;

      var alertasList = document.getElementById("otimizar-alertas");
      alertasList.textContent = "";
      plan.alertas.forEach(function (alerta) {
        var li = document.createElement("li");
        li.textContent = alerta;
        alertasList.appendChild(li);
      });

      var passosList = document.getElementById("otimizar-passos");
      passosList.textContent = "";
      plan.passos.forEach(function (passo) {
        var li = document.createElement("li");
        li.textContent = passo;
        passosList.appendChild(li);
      });

      var ferramentasList = document.getElementById("otimizar-ferramentas");
      ferramentasList.textContent = "";
      plan.ferramentas.forEach(function (ferramenta) {
        var li = document.createElement("li");
        li.textContent = ferramenta;
        ferramentasList.appendChild(li);
      });

      resultPanel.hidden = false;
      resultPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
})();