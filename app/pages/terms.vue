<script setup lang="ts">
useSeoMeta({
  title: "Términos de Uso",
  description:
    "Lee los términos y condiciones de uso de AuraPic, la plataforma de edición de fotos con IA.",
});
</script>

<template>
  <div class="py-12 lg:py-20">
    <UContainer class="max-w-4xl">
      <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-8">
        Términos de Uso
      </h1>

      <div class="prose prose-gray dark:prose-invert max-w-none">
        <p class="text-gray-500">
          Última actualización:
          {{
            new Date().toLocaleDateString("es-ES", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })
          }}
        </p>

        <h2>1. Aceptación de los Términos</h2>
        <p>
          Al acceder y utilizar AuraPic ("el Servicio"), aceptas estar sujeto a
          estos Términos de Uso. Si no estás de acuerdo con alguna parte de
          estos términos, no podrás acceder al Servicio.
        </p>

        <h2>2. Descripción del Servicio</h2>
        <p>
          AuraPic es una plataforma de procesamiento de imágenes impulsada por
          inteligencia artificial que permite a los usuarios mejorar y optimizar
          fotografías de productos para uso comercial.
        </p>

        <h2>3. Cuentas de Usuario</h2>
        <p>
          Para utilizar ciertas funciones del Servicio, debes registrarte y
          crear una cuenta. Eres responsable de mantener la confidencialidad de
          tu contraseña y de todas las actividades que ocurran bajo tu cuenta.
        </p>

        <h2>4. Uso Aceptable</h2>
        <p>Te comprometes a no utilizar el Servicio para:</p>
        <ul>
          <li>
            Subir contenido ilegal, ofensivo o que viole derechos de terceros
          </li>
          <li>Intentar acceder a sistemas sin autorización</li>
          <li>Distribuir malware o código malicioso</li>
          <li>Realizar actividades que sobrecarguen la infraestructura</li>
        </ul>

        <h2>5. Propiedad Intelectual</h2>
        <p>
          Mantienes todos los derechos sobre las imágenes que subes. Al usar el
          Servicio, nos otorgas licencia limitada para procesar tus imágenes
          únicamente con el propósito de proveer el servicio solicitado.
        </p>

        <h2>6. Créditos y Pagos</h2>
        <p>
          El Servicio opera con un sistema de créditos. Los créditos no
          utilizados no son reembolsables ni transferibles. Los precios pueden
          cambiar con previo aviso.
        </p>

        <h2>7. Limitación de Responsabilidad</h2>
        <p>
          El Servicio se proporciona "tal cual" sin garantías de ningún tipo. No
          seremos responsables por daños indirectos, incidentales o
          consecuentes.
        </p>

        <h2>8. Modificaciones</h2>
        <p>
          Nos reservamos el derecho de modificar estos términos en cualquier
          momento. Te notificaremos de cambios significativos a través del
          correo electrónico asociado a tu cuenta.
        </p>

        <h2>9. Contacto</h2>
        <p>
          Para preguntas sobre estos Términos, contáctanos en:
          <a
            href="mailto:legal@aurapic.com"
            class="text-blue-600 hover:underline"
            >legal@aurapic.com</a
          >
        </p>
      </div>
    </UContainer>
  </div>
</template>
