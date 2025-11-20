import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="relative z-10 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
    <!-- Header -->
    <div class="text-center mb-8 sm:mb-12">
      <!-- Logo completo (mismo para mobile y desktop) -->
      <svg class="w-36 sm:w-48 md:w-56 h-auto mx-auto mb-6 drop-shadow-[0_0_10px_rgba(201,161,70,0.3)]" data-name="Capa 1" viewBox="63 24 119 87" xmlns="http://www.w3.org/2000/svg">
        <path d="m149.03,107.19h-17l-8.5-17h-47.23l-8.77,17h-3.49L103.05,31.26h6.97l39.01,75.93Zm-27.03-20.06l-21.73-43.33-22.29,43.33h44.03Z" style="fill: #c9a146; stroke-width: 0px;"></path>
        <path d="m146.5,43.8s-19,1.67-19.09,2.51c.36.07.63.11.63.11h18.34c16.08,0,21.08,9.65,21.08,19.65s-8.93,20.72-20.85,20.72h-18.58v2.62h10.72c3.87,0,19.5-.79,19.06-.95,15.96-3.1,23.34-12.87,23.34-22.51,0-11.2-10.01-22.16-34.66-22.16Z" style="fill: #c9a146; stroke-width: 0px;"></path>
        <polygon points="114.03 43.67 147.19 43.8 147.19 46.43 107.26 46.43 114.03 43.67" style="fill: #c9a146; stroke-width: 0px;"></polygon>
        <polygon points="150.02 88.39 164.27 83.88 183.16 120.65 166.17 120.65 150.02 88.39" style="fill: #c9a146; stroke-width: 0px;"></polygon>
        <path d="m133.35,25.26c3.57,0,6.05,2.48,6.05,6.05s-2.48,5.94-6.05,5.94-5.94-2.38-5.94-5.94,2.38-6.05,5.94-6.05Z" style="fill: #c9a146; stroke-width: 0px;"></path>
      </svg>

      <h1 class="text-2xl sm:text-3xl font-light tracking-[0.3em] mb-2 uppercase" style="color: #c9a146; text-shadow: 0 0 20px rgba(201, 161, 70, 0.3);">ÁLVAREZ • REY</h1>
      <p class="text-sm sm:text-base font-normal tracking-[0.15em] uppercase" style="color: #dbb65d;">Estudio Jurídico</p>
    </div>

    <!-- Links -->
    <div class="flex flex-col gap-3 sm:gap-4 mb-8 sm:mb-12">
      <a href="https://alvarez-rey.vercel.app/" target="_blank" rel="noopener noreferrer"
         class="glass-button flex items-center gap-3 sm:gap-4 px-5 sm:px-7 py-4 sm:py-5 no-underline group">
        <svg class="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="#c9a146" stroke-width="2">
          <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z"></path>
          <path d="M12 2v20M2 12h20"></path>
        </svg>
        <span class="flex-1 text-left text-sm sm:text-base font-medium tracking-wide" style="color: #c9a146;">Sitio Web</span>
      </a>

      <a href="https://wa.me/543412157660" target="_blank" rel="noopener noreferrer"
         class="glass-button flex items-center gap-3 sm:gap-4 px-5 sm:px-7 py-4 sm:py-5 no-underline group">
        <svg class="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="#c9a146">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span class="flex-1 text-left text-sm sm:text-base font-medium tracking-wide" style="color: #c9a146;">WhatsApp</span>
      </a>
    </div>

    <!-- Footer -->
    <footer class="text-center pt-6 sm:pt-8 mt-6 sm:mt-8" style="border-top: 1px solid rgba(201, 161, 70, 0.2);">
      <p class="text-xs sm:text-sm tracking-wider" style="color: #dbb65d;">Rosario, Santa Fe, Argentina</p>
    </footer>
  </div>
`
