(function () {
  "use strict";

  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var menu = document.getElementById("nav-menu");
    if (!toggle || !menu) {
      return;
    }

    function closeMenu(returnFocus) {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menu de navegação");
      if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
      );
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        closeMenu(true);
      }
    });

    var links = menu.querySelectorAll("a");
    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("open")) {
          closeMenu(false);
        }
      });
    });
  }

  function setFieldError(inputEl, errorEl, message) {
    if (errorEl) {
      errorEl.textContent = message;
    }
    if (inputEl) {
      if (message) {
        inputEl.classList.add("input-invalid");
        inputEl.setAttribute("aria-invalid", "true");
      } else {
        inputEl.classList.remove("input-invalid");
        inputEl.removeAttribute("aria-invalid");
      }
    }
  }

  function initContactForm() {
    var form = document.getElementById("form-contato");
    if (!form) {
      return;
    }

    var nomeInput = document.getElementById("contato-nome");
    var emailInput = document.getElementById("contato-email");
    var assuntoInput = document.getElementById("contato-assunto");
    var mensagemInput = document.getElementById("contato-mensagem");

    var erroNome = document.getElementById("erro-nome");
    var erroEmail = document.getElementById("erro-email");
    var erroAssunto = document.getElementById("erro-assunto");
    var erroMensagem = document.getElementById("erro-mensagem");
    var feedback = document.getElementById("contato-feedback");

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function validateForm() {
      var valid = true;
      var firstInvalid = null;

      var nomeVal = nomeInput.value.trim();
      if (nomeVal.length < 2) {
        setFieldError(nomeInput, erroNome, "Informe seu nome completo (mínimo 2 caracteres).");
        valid = false;
        firstInvalid = firstInvalid || nomeInput;
      } else {
        setFieldError(nomeInput, erroNome, "");
      }

      var emailVal = emailInput.value.trim();
      if (!emailVal) {
        setFieldError(emailInput, erroEmail, "O campo de e-mail é obrigatório.");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, erroEmail, "Informe um formato de e-mail válido (ex.: nome@dominio.com).");
        valid = false;
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, erroEmail, "");
      }

      var assuntoVal = assuntoInput.value.trim();
      if (assuntoVal.length < 3) {
        setFieldError(assuntoInput, erroAssunto, "Informe o assunto da mensagem (mínimo 3 caracteres).");
        valid = false;
        firstInvalid = firstInvalid || assuntoInput;
      } else {
        setFieldError(assuntoInput, erroAssunto, "");
      }

      var mensagemVal = mensagemInput.value.trim();
      if (mensagemVal.length < 10) {
        setFieldError(mensagemInput, erroMensagem, "Escreva uma mensagem com pelo menos 10 caracteres.");
        valid = false;
        firstInvalid = firstInvalid || mensagemInput;
      } else {
        setFieldError(mensagemInput, erroMensagem, "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return valid;
    }

    [nomeInput, emailInput, assuntoInput, mensagemInput].forEach(function (field) {
      field.addEventListener("input", function () {
        var errEl = document.getElementById("erro-" + field.id.replace("contato-", ""));
        if (field.classList.contains("input-invalid")) {
          setFieldError(field, errEl, "");
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      feedback.hidden = true;
      feedback.className = "feedback-box";

      if (!validateForm()) {
        feedback.classList.add("error");
        feedback.textContent = "Corrija os campos destacados antes de enviar.";
        feedback.hidden = false;
        return;
      }

      var nomeSeguro = nomeInput.value.trim();
      var emailSeguro = emailInput.value.trim();

      feedback.textContent = "";
      var titleEl = document.createElement("strong");
      titleEl.textContent = "Envio simulado concluído com sucesso! ";
      var descEl = document.createElement("span");
      descEl.textContent =
        "Obrigado, " +
        nomeSeguro +
        ". Seus dados passaram pela validação local (e-mail informado: " +
        emailSeguro +
        "). Lembrando: nenhuma mensagem real foi enviada e nenhum dado foi salvo.";

      feedback.appendChild(titleEl);
      feedback.appendChild(descEl);
      feedback.classList.add("success");
      feedback.hidden = false;
      form.reset();
    });
  }

  window.PCistaUtils = {
    setFieldError: setFieldError
  };

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initContactForm();
  });
})();