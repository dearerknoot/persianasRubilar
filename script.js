document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const progress = document.getElementById("scrollProgress");
  const backTop = document.getElementById("backTop");
  const year = document.getElementById("year");

  year.textContent = new Date().getFullYear();

  let lastScrollY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;

    // Oculta a barra ao rolar para baixo e reexibe ao rolar para cima
    if (y > lastScrollY && y > 100) {
      nav.classList.add("nav-hidden");
    } else {
      nav.classList.remove("nav-hidden");
    }
    lastScrollY = y;

    nav.classList.toggle("scrolled", y > 35);
    backTop.classList.toggle("show", y > 500);

    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    // Highlight do item visível no menu
    document.querySelectorAll("main section[id]").forEach(section => {
      const top = section.offsetTop - 130;
      const bottom = top + section.offsetHeight;
      if (y >= top && y < bottom) {
        document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
        const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
        if (active) active.classList.add("active");
      }
    });
  };
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  // Reveal animations
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Counter animation
  const counters = document.querySelectorAll("[data-counter]");
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.counter);
      let current = 0;
      const duration = 1100;
      const start = performance.now();

      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        current = Math.floor((1 - Math.pow(1 - progress, 3)) * target);
        el.textContent = current + (target === 100 ? "%" : target === 37 ? "+" : "");
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, {threshold:0.7});
  counters.forEach(el => counterObserver.observe(el));

  // Product filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const products = document.querySelectorAll(".product-item");

  filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      filterButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      products.forEach(item => {
        const show = filter === "all" || item.dataset.category === filter;
        item.style.display = show ? "" : "none";
        if (show) {
          item.animate(
            [{opacity:0, transform:"translateY(12px)"}, {opacity:1, transform:"translateY(0)"}],
            {duration:350, easing:"ease-out"}
          );
        }
      });
    });
  });

  // Product modal
  const productDetails = {
    "Horizontal": "Uma solução clássica para controlar a entrada de luz com precisão. Funciona muito bem em ambientes residenciais e escritórios.",
    "Vertical": "Indicada para janelas e vãos maiores, combina praticidade com uma estética leve e contemporânea.",
    "Romana": "A opção para quem busca um acabamento mais sofisticado. As dobras criam textura e valorizam a decoração.",
    "Rolo": "Visual minimalista e funcional. Excelente para projetos modernos que priorizam linhas limpas.",
    "Double Vision": "Alterna faixas translúcidas e opacas, permitindo diferentes níveis de iluminação e privacidade ao longo do dia."
  };

  const modalElement = document.getElementById("productModal");
  const modal = new bootstrap.Modal(modalElement);
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");

  document.querySelectorAll(".product-link").forEach(button => {
    button.addEventListener("click", () => {
      const product = button.dataset.product;
      modalTitle.textContent = product;
      modalText.textContent = productDetails[product] || "Entre em contato para receber mais informações sobre este modelo.";
      modal.show();
    });
  });

  // Contact form: front-end validation + success feedback.

 const form = document.getElementById("contactForm");

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const whatsappNumber = "5551999627101";

    const textMessage = 
      `*Novo Contato via Site*\n\n` +
      `*Nome:* ${name}\n` +
      `*Telefone:* ${phone}\n` +
      `*E-mail:* ${email}\n` +
      `*Assunto:* ${subject || "Não informado"}\n` +
      `*Mensagem:* ${message}`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;

    window.open(whatsappUrl, "_blank");

    form.reset();
    form.classList.remove("was-validated");
  });

  // Close mobile menu after navigation.
  document.querySelectorAll("#navMenu .nav-link, #navMenu .btn").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navMenu");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
//   const form = document.getElementById("contactForm");
//   const toast = new bootstrap.Toast(document.getElementById("successToast"), {delay:4500});

//   form.addEventListener("submit", event => {
//     event.preventDefault();
//     if (!form.checkValidity()) {
//       form.classList.add("was-validated");
//       return;
//     }
//     toast.show();
//     form.reset();
//     form.classList.remove("was-validated");
//   });

//   // Close mobile menu after navigation.
//   document.querySelectorAll("#navMenu .nav-link, #navMenu .btn").forEach(link => {
//     link.addEventListener("click", () => {
//       const menu = document.getElementById("navMenu");
//       if (menu.classList.contains("show")) {
//         bootstrap.Collapse.getOrCreateInstance(menu).hide();
//       }
//     });
//   });
// });