/* Mini Majors Christmas 2026 add-on.
   Adds a seasonal booking banner after the existing site header.
   It does not replace or remove existing content. */
(function(){
  if(document.querySelector(".mm-christmas-banner")) return;
  const banner=document.createElement("section");
  banner.className="mm-christmas-banner";
  banner.setAttribute("aria-labelledby","mm-xmas-title");
  banner.innerHTML=`
    <div class="mm-christmas-inner">
      <div class="mm-christmas-kicker">December 2026 • Christmas bookings are open</div>
      <h2 id="mm-xmas-title">Make your celebration <span>move.</span></h2>
      <p>Bring the energy of Mini Majors Dance Crew to your Christmas party, corporate celebration, wedding or private event. Book our dancers for a performance that gets everyone talking.</p>
      <div class="mm-christmas-actions">
        <a class="mm-christmas-btn alt" href="#book">Book the crew</a>
        <a class="mm-christmas-btn" href="#book">Ask about Christmas offers</a>
      </div>
      <p class="mm-christmas-note">Performance dates, availability and package details are confirmed directly with Mini Majors.</p>
    </div>`;
  const header=document.querySelector("header");
  if(header && header.parentNode){header.insertAdjacentElement("afterend",banner);}
  else {document.body.insertBefore(banner,document.body.firstChild);}
  // Point the booking buttons to the existing booking form without changing it.
  const form=document.querySelector("#book, #booking, form, [id*='book']");
  if(form && !form.id) form.id="mm-christmas-booking";
  if(form && form.id==="mm-christmas-booking"){
    banner.querySelectorAll('a[href="#book"]').forEach(a=>a.setAttribute("href","#mm-christmas-booking"));
  }
})();
