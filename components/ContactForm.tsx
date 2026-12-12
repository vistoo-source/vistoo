"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";

const PLANS = [
  { id: "essencial", label: "Essencial", price: "€397 setup + €55/mês" },
  {
    id: "crescimento",
    label: "Crescimento",
    price: "€597 setup + €55/mês",
    featured: true,
  },
] as const;

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [selectedPlan, setSelectedPlan] = useState("Ainda não sei");
  const [addonActive, setAddonActive] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  // Transporta o plano/add-on clicado nos preços (data-plan/data-addon)
  // e aceita ?plano=essencial|crescimento&addon=1 em links partilhados.
  useEffect(() => {
    const applyPlan = (id: string | null) => {
      const plan = PLANS.find((pl) => pl.id === id);
      if (plan) setSelectedPlan(`${plan.label} — ${plan.price}`);
    };
    const params = new URLSearchParams(window.location.search);
    applyPlan(params.get("plano"));
    if (params.get("addon") === "1") setAddonActive(true);

    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(
        "[data-plan],[data-addon]"
      );
      if (!target) return;
      applyPlan(target.dataset.plan ?? null);
      if (target.dataset.addon) setAddonActive(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const handleTelInput = (e: React.FormEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const digits = input.value.replace(/\D/g, "").slice(0, 9);
    let formatted = digits;
    if (digits.length > 6)
      formatted =
        digits.slice(0, 3) +
        " " +
        digits.slice(3, 6) +
        " " +
        digits.slice(6);
    else if (digits.length > 3)
      formatted = digits.slice(0, 3) + " " + digits.slice(3);
    input.value = formatted;
  };

  const handleTelKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const allowed = [
      "Backspace",
      "Delete",
      "Tab",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Home",
      "End",
    ];
    if (!allowed.includes(e.key) && !/^\d$/.test(e.key)) e.preventDefault();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    const btn = btnRef.current;
    if (!form || !btn) return;

    const nome = (form.querySelector("#nome") as HTMLInputElement).value.trim();
    const clinica = (
      form.querySelector("#clinica") as HTMLInputElement
    ).value.trim();
    const email = (
      form.querySelector("#email") as HTMLInputElement
    ).value.trim();
    const tel = (form.querySelector("#tel") as HTMLInputElement).value.trim();
    const msg = (
      form.querySelector("#msg") as HTMLTextAreaElement
    ).value.trim();

    btn.textContent = "A enviar…";
    btn.disabled = true;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          clinica,
          email,
          tel,
          plano: selectedPlan,
          addon: addonActive,
          msg,
        }),
      });

      if (res.ok) {
        setStatus("sent");
        btn.textContent = "Pedido enviado ✓";
        btn.style.background = "#22C55E";
        form.reset();
        setSelectedPlan("Ainda não sei");
        setAddonActive(false);
        setTimeout(() => {
          btn.textContent = "Enviar pedido";
          btn.disabled = false;
          btn.style.background = "";
        }, 3000);
      } else {
        throw new Error("webhook failed");
      }
    } catch {
      setStatus("error");
      btn.textContent = "Erro — tente de novo";
      btn.style.background = "#EF4444";
      btn.disabled = false;
      setTimeout(() => {
        btn.textContent = "Enviar pedido";
        btn.style.background = "";
      }, 3000);
    }
  };

  return (
    <form
      ref={formRef}
      className="contact__form"
      id="contactForm"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" name="nome" type="text" placeholder="Nome" required />
      </div>
      <div className="field">
        <label htmlFor="clinica">Nome da clínica</label>
        <input
          id="clinica"
          name="clinica"
          type="text"
          placeholder="Ex.: Clínica Sofia"
        />
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="o.seu@email.pt"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="tel">Telefone</label>
          <input
            id="tel"
            name="tel"
            type="tel"
            placeholder="912 345 678"
            maxLength={11}
            autoComplete="tel"
            inputMode="numeric"
            onInput={handleTelInput}
            onKeyDown={handleTelKeyDown}
          />
        </div>
      </div>

      {/* Plan selector */}
      <div className="field">
        <label>Plano de interesse</label>
        <input type="hidden" name="plano" value={selectedPlan} readOnly />
        <div className="plan-cards">
          {PLANS.map((plan) => {
            const value = `${plan.label} — ${plan.price}`;
            const active = selectedPlan === value;
            return (
              <button
                key={plan.id}
                type="button"
                className={`plan-card${active ? " plan-card--active" : ""}`}
                onClick={() => setSelectedPlan(value)}
                aria-pressed={active}
              >
                {'featured' in plan && plan.featured && (
                  <span className="plan-card__badge">Mais escolhido</span>
                )}
                <span className="plan-card__label">{plan.label}</span>
                <span className="plan-card__price">{plan.price}</span>
                <span className="plan-card__check" aria-hidden="true">
                  <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 6l2.5 2.5L10 3.5" />
                  </svg>
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className={`plan-undecided${selectedPlan === "Ainda não sei" ? " plan-undecided--active" : ""}`}
          onClick={() => setSelectedPlan("Ainda não sei")}
        >
          Ainda não sei
        </button>
      </div>

      {/* Add-on toggle */}
      <button
        type="button"
        className={`addon-toggle${addonActive ? " addon-toggle--active" : ""}`}
        onClick={() => setAddonActive((v) => !v)}
        aria-pressed={addonActive}
      >
        <div className="addon-toggle__text">
          <span className="addon-toggle__label">
            Add-on Crescimento SEO com IA
          </span>
          <span className="addon-toggle__sub">
            +€89/mês · cancele quando quiser
          </span>
        </div>
        <div
          className={`toggle-sw${addonActive ? " toggle-sw--on" : ""}`}
          aria-hidden="true"
        >
          <div className="toggle-sw__thumb" />
        </div>
      </button>

      <div className="field">
        <label htmlFor="msg">Conte-nos sobre o projeto</label>
        <textarea
          id="msg"
          name="msg"
          rows={4}
          placeholder="Tipo de clínica, tratamentos, prazos…"
        />
      </div>
      <button ref={btnRef} type="submit" className="btn btn--primary btn--full">
        Enviar pedido
      </button>
      {status === "sent" && (
        <p className="form__status form__status--ok" role="status">
          Pedido enviado, obrigado. Respondemos em breve — se preferir, fale
          connosco já pelo WhatsApp.
        </p>
      )}
      {status === "error" && (
        <p className="form__status form__status--err" role="alert">
          Não foi possível enviar. Tente de novo ou fale connosco pelo
          WhatsApp.
        </p>
      )}
      <p className="form__tos">
        Ao enviar, concorda com a nossa{" "}
        <a href="/privacidade">política de privacidade</a>.
      </p>
    </form>
  );
}
