<template>
  <header class="w-full bg-stone-100 text-sm py-3 shadow font-serif">
    <nav
      class="max-w-[85rem] w-full mx-auto px-4 flex items-center justify-between"
    >
      <h1 class="text-xl font-semibold text-gray-800">Projektkezelő</h1>
      <div class="flex flex-row items-center gap-3 sm:gap-6">
        <router-link
          to="/uj-projekt"
          class="font-medium text-gray-600 hover:text-green-500 transition"
        >
          Új Projekt hozzáadása
        </router-link>

        <router-link
          to="/projektek"
          class="font-medium text-gray-600 hover:text-green-500 transition"
        >
          Projektek Listája
        </router-link>
      </div>
    </nav>
  </header>
</template>
