<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-app-bar-title>HotelMype</v-app-bar-title>
    </v-app-bar>

    <v-navigation-drawer app>
      <v-list density="compact" nav>
        <v-list-item to="/admin/dashboard" title="Dashboard" />
        <v-list-item to="/admin/usuarios"  title="Usuarios" />
        <v-list-item to="/admin/reservas"  title="Reservas" />
        <v-list-item to="/admin/pagos"     title="Pagos" />
        <v-list-item to="/admin/facturacion" title="Facturación" />
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>
