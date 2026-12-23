// Pulsante «Manda il punteggio a un compagno», usato da tutte le pagine del sito.
// Non raccoglie e non invia niente da solo: apre la condivisione del telefono (o copia il testo) con il punteggio e il link.
{
  const SITO = "https://cecc-code.github.io/studiacongigi/";
  const sicuro = t => String(t).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
  // testo: la frase con il punteggio; pagina: file da aprire ("" = pagina iniziale); classe: stile del pulsante
  window.bottoneManda = (testo, pagina, classe) =>
    `<button type="button" class="${classe}" data-manda="${sicuro(testo)}" data-pagina="${sicuro(pagina)}">Manda il punteggio a un compagno</button>`;
  const copia = async testo => {
    try { await navigator.clipboard.writeText(testo); return true; } catch {}
    const a = document.createElement("textarea");
    a.value = testo; a.style.cssText = "position:fixed;top:0;opacity:0"; document.body.append(a); a.select();
    let fatto = false; try { fatto = document.execCommand("copy"); } catch {}
    a.remove(); return fatto;
  };
  document.addEventListener("click", async ev => {
    const b = ev.target.closest("[data-manda]"); if (!b) return;
    const text = b.dataset.manda, url = SITO + b.dataset.pagina;
    if (navigator.share) {
      try { await navigator.share({text, url}); return; }
      catch (e) { if (e.name === "AbortError") return; } // chi chiude il riquadro ha cambiato idea
    }
    const prima = b.dataset.nome ||= b.textContent;
    b.textContent = await copia(text + " " + url) ? "Copiato: incollalo in chat" : "Copia non riuscita";
    setTimeout(() => { b.textContent = prima; }, 3000);
  });
}
