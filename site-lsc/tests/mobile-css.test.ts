import { describe, expect, it } from "vitest";
import { decl, px } from "./css";

const DESKTOP = "(min-width: 1024px)";

describe("mobile: escala", () => {
  it("não reduz a escala no celular (zoom 1 por padrão)", () => {
    expect(decl(":root", "--zoom")).toBe("1");
  });

  it("mantém a escala de 80% no desktop", () => {
    expect(decl(":root", "--zoom", DESKTOP)).toBe("0.8");
  });
});

describe("mobile: menu recolhível", () => {
  const MENU = "(max-width: 900px)";

  it("esconde o botão Menu no desktop", () => {
    expect(decl(".menu-btn", "display")).toBe("none");
  });

  it("no celular mostra o botão e recolhe a navegação (só com JS, via .js-menu)", () => {
    expect(decl(".site-header.js-menu .menu-btn", "display", MENU)).toBe("inline-flex");
    expect(decl(".site-header.js-menu .nav", "display", MENU)).toBe("none");
    expect(decl(".site-header.js-menu .nav.open", "display", MENU)).toBe("flex");
    expect(decl(".site-header.js-menu .nav.open", "flex-direction", MENU)).toBe("column");
  });

  it("a barra do topo fica baixa no celular", () => {
    expect(decl(".site-header .wrap", "min-height", MENU)).toBe("60px");
    expect(decl(".brand-sub", "display", MENU)).toBe("none");
  });
});

const PHONE = "(max-width: 640px)";

describe("mobile: tipografia", () => {
  it("corpo com 16px", () => {
    expect(decl("body", "font-size", PHONE)).toBe("16px");
  });

  it.each([
    [".home-h1", 40], [".h1", 40], [".pj-h1", 40], [".nf-h1", 40], [".prof-h1", 36],
    [".pub-h1", 32], [".sr-h1", 32], [".total-n", 56], [".stat-n", 40],
  ])("título %s com no máximo %ipx", (sel, max) => {
    const v = px(decl(sel, "font-size", PHONE));
    expect(v).toBeGreaterThanOrEqual(24);
    expect(v).toBeLessThanOrEqual(max);
  });

  it.each([".home-h1", ".h1", ".pj-h1", ".pub-h1", ".prof-h1"])("título %s quebra palavras longas", (sel) => {
    expect(decl(sel, "overflow-wrap", PHONE)).toBe("break-word");
    expect(decl(sel, "hyphens", PHONE)).toBe("auto");
  });

  it.each([".t21", ".t22", ".t24", ".lead", ".home-lead", ".about-text p", ".box-p", ".contact-cta p", ".pub-t", ".srch input"])(
    "texto grande %s fica entre 16 e 19px",
    (sel) => {
      const v = px(decl(sel, "font-size", PHONE));
      expect(v).toBeGreaterThanOrEqual(16);
      expect(v).toBeLessThanOrEqual(19);
    },
  );

  it("título de seção menor", () => {
    expect(decl(".bar h2", "font-size", PHONE)).toBe("26px");
  });
});

describe("mobile: espaçamento", () => {
  it("laterais de 16px e menos espaço no fim da página", () => {
    expect(decl(".wrap", "padding-left", PHONE)).toBe("16px");
    expect(decl(".wrap", "padding-right", PHONE)).toBe("16px");
    expect(decl("#conteudo", "padding-bottom", PHONE)).toBe("56px");
  });

  it.each([[".pt56", "padding-top", "32px"], [".mt56", "margin-top", "32px"], [".pt40", "padding-top", "28px"], [".pt48", "padding-top", "28px"], [".mt40", "margin-top", "28px"], [".mt48", "margin-top", "28px"]])(
    "%s %s = %s",
    (sel, prop, v) => {
      expect(decl(sel, prop, PHONE)).toBe(v);
    },
  );

  it("título de seção solto, só com respiro embaixo", () => {
    expect(decl(".bar", "padding", PHONE)).toBe("0 2px 14px");
  });

  it.each([
    ".box-p", ".box-note", ".cell", ".cell-body", ".row", ".fact", ".pub-fact", ".pub-row", ".repo", ".ds-body", ".cta-box",
    ".sr-project-body", ".hero-main", ".home-hero-text", ".pj-head", ".pub-head", ".sr-head", ".prof-id", ".traj-row",
    ".about-text", ".contact", ".stats-band", ".nf-text", ".sw-cell", ".total",
  ])("%s com padding 20px", (sel) => {
    expect(decl(sel, "padding", PHONE)).toBe("20px");
  });

  it.each([".about-text", ".contact", ".split", ".pj-head"])("%s com gap de 24px", (sel) => {
    expect(decl(sel, "gap", PHONE)).toBe("24px");
  });

  it("pilhas com gap de 28px", () => {
    expect(decl(".stack", "gap", PHONE)).toBe("28px");
  });

  it("seta dos cards acompanha o padding menor", () => {
    expect(decl(".cell .ar", "top", PHONE)).toBe("18px");
    expect(decl(".cell .ar", "right", PHONE)).toBe("20px");
  });
});

describe("mobile: grades e linhas", () => {
  it("contato empilha rótulo e valor", () => {
    expect(decl(".contact-list > div", "grid-template-columns", PHONE)).toBe("1fr");
    expect(decl(".contact-list > div", "gap", PHONE)).toBe("4px");
  });

  it.each([
    [".home-hero-photo", "min-height", "240px"],
    [".pj-img", "height", "220px"],
    [".ds-img", "min-height", "200px"],
    [".plogo", "height", "120px"],
    [".stat", "padding", "16px"],
  ])("%s: %s = %s", (sel, prop, v) => {
    expect(decl(sel, prop, PHONE)).toBe(v);
  });

  it("parceiros em duas colunas", () => {
    expect(decl(".partner-cells", "grid-template-columns", PHONE)).toBe("repeat(auto-fill, minmax(140px, 1fr))");
  });

  it("dados da publicação em duas colunas", () => {
    expect(decl(".pub-facts", "grid-template-columns", PHONE)).toBe("repeat(2, minmax(0, 1fr))");
  });

  it("fatos e lateral da publicação quebram linha", () => {
    expect(decl(".fact", "flex-wrap", PHONE)).toBe("wrap");
    expect(decl(".pub-side", "flex-wrap", PHONE)).toBe("wrap");
  });

  it("linha de dataset: licença abaixo do nome, seta no canto", () => {
    expect(decl(".row.ds-row", "grid-template-columns", PHONE)).toBe("minmax(0, 1fr) 24px");
    expect(decl(".row.ds-row > :nth-child(2)", "grid-row", PHONE)).toBe("2");
    expect(decl(".row.ds-row > :nth-child(2)", "justify-self", PHONE)).toBe("start");
    expect(decl(".row.ds-row .ar", "grid-area", PHONE)).toBe("1 / 2");
  });
});

describe("mobile: toque e controles", () => {
  const TOUCH = "(pointer: coarse)";
  const NO_HOVER = "(hover: none)";

  it.each([".mb", ".pl"])("%s com área de toque de 44px em telas de toque", (sel) => {
    expect(decl(sel, "min-height", TOUCH)).toBe("44px");
  });

  it("links da trilha com área de toque maior", () => {
    expect(decl(".crumbs a", "display", TOUCH)).toBe("inline-block");
    expect(decl(".crumbs a", "padding", TOUCH)).toBe("12px 0");
  });

  it("filtros numa linha só, com rolagem lateral", () => {
    expect(decl(".pills", "flex-wrap", PHONE)).toBe("nowrap");
    expect(decl(".pills", "overflow-x", PHONE)).toBe("auto");
    expect(decl(".pills", "max-width", PHONE)).toBe("100%");
    expect(decl(".pills", "scroll-snap-type", PHONE)).toBe("x proximity");
    expect(decl(".pl", "flex", PHONE)).toBe("none");
    expect(decl(".frow > .frow", "min-width", PHONE)).toBe("0");
    expect(decl(".frow > .frow", "max-width", PHONE)).toBe("100%");
  });

  it("botões principais empilhados e com largura total em telas estreitas", () => {
    expect(decl(".btns > *", "flex", "(max-width: 420px)")).toBe("1 1 100%");
    expect(decl(".btns > *", "justify-content", "(max-width: 420px)")).toBe("center");
    expect(decl(".btns", "gap")).toBe("12px");
  });

  it("busca com campo de 52px e botão mais estreito", () => {
    expect(decl(".srch input", "min-height", PHONE)).toBe("52px");
    expect(decl(".srch button", "padding", PHONE)).toBe("0 18px");
  });

  it("BibTeX com fonte menor", () => {
    expect(decl(".bib", "font-size", PHONE)).toBe("12px");
  });

  it("efeitos de hover não grudam depois do toque", () => {
    expect(decl(".b1:hover::before", "width", NO_HOVER)).toBe("0");
    expect(decl(".mb:hover::before", "width", NO_HOVER)).toBe("0");
    expect(decl(".b2:hover", "color", NO_HOVER)).toBe("var(--ink)");
    expect(decl(".mb:not(.on):hover", "color", NO_HOVER)).toBe("var(--ink)");
    expect(decl(".on-dark .mb:not(.on):hover", "color", NO_HOVER)).toBe("#fff");
    expect(decl(".cell:hover .img > div", "transform", NO_HOVER)).toBe("none");
    expect(decl(".cell:hover .ar", "transform", NO_HOVER)).toBe("none");
    expect(decl(".row:hover .ar", "transform", NO_HOVER)).toBe("none");
  });
});

describe("mobile: sem rolagem lateral", () => {
  it("o campo de busca não impõe largura mínima (cabe em telas de 360px)", () => {
    // Sem isso, a largura intrínseca do <input> (~250px) + o botão alarga a coluna do topo.
    expect(decl(".srch input", "width")).toBe("0");
  });
});

describe("mobile: nomes de repositório", () => {
  it("nome longo de repositório quebra em vez de alargar a página", () => {
    expect(decl(".sw-name", "overflow-wrap")).toBe("anywhere");
  });

  it("nome de repositório menor no celular", () => {
    expect(decl(".sw-name", "font-size", PHONE)).toBe("19px");
  });
});
