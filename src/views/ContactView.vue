<script setup lang="ts">
import { FormKit } from '@formkit/vue'
import { onMounted, ref } from 'vue'

const accessKey = '3353774b-c690-4aa2-ae0e-790d5095d541'
const hcaptchaSiteKey = '50b2fe65-b00b-4b9e-ad62-3ba471098be2'
const hcaptchaScript = 'https://js.hcaptcha.com/1/api.js?render=explicit'

type HCaptchaApi = {
  render: (
    element: HTMLElement,
    options: {
      sitekey: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    }
  ) => string
  reset: (widgetId?: string) => void
}

type FormData = {
  name: string
  email: string
  comments: string
  botcheck?: boolean
}

const success = ref(false)
const error = ref('')
const captchaToken = ref('')
const captchaEl = ref<HTMLElement | null>(null)
let widgetId = ''

function hcaptcha() {
  return (window as Window & { hcaptcha?: HCaptchaApi }).hcaptcha
}

function loadHCaptcha() {
  if (hcaptcha()) return Promise.resolve()

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${hcaptchaScript}"]`)
  if (existing) {
    return new Promise<void>((resolve, reject) => {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(), { once: true })
    })
  }

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = hcaptchaScript
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject()
    document.head.appendChild(script)
  })
}

function resetCaptcha() {
  captchaToken.value = ''
  hcaptcha()?.reset(widgetId)
}

onMounted(async () => {
  try {
    await loadHCaptcha()
  } catch {
    error.value = 'The captcha could not be loaded. Please refresh and try again.'
    return
  }

  const api = hcaptcha()
  if (!api || !captchaEl.value) return

  widgetId = api.render(captchaEl.value, {
    sitekey: hcaptchaSiteKey,
    callback: (token) => {
      captchaToken.value = token
      error.value = ''
    },
    'expired-callback': () => {
      captchaToken.value = ''
    },
    'error-callback': () => {
      captchaToken.value = ''
      error.value = 'The captcha could not be completed. Please try again.'
    }
  })
})

async function handleSubmit(formData: FormData) {
  error.value = ''

  if (formData.botcheck) {
    success.value = true
    return
  }

  if (!captchaToken.value) {
    error.value = 'Please complete the captcha.'
    return
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: 'New message from your site',
      from_name: 'Rory Hurlburt',
      name: formData.name,
      email: formData.email,
      message: formData.comments,
      replyto: formData.email,
      'h-captcha-response': captchaToken.value
    })
  })

  const result = (await response.json()) as { success?: boolean }

  if (!response.ok || !result.success) {
    error.value = 'The message could not be sent. Please try again.'
    resetCaptcha()
    return
  }

  success.value = true
}
</script>

<template>
  <div class="container">
    <div class="row">
      <div class="column-6 column-md-6">
        <h1>Contact</h1>
      </div>
    </div>
    <div class="row">
      <div class="column-6 column-md-6">
        <div class="success-msg" v-if="success">
          <p><strong>Success!</strong> Your message has been sent. Thank you!</p>
        </div>
        <FormKit
          id="contact-form"
          type="form"
          :submit-attrs="{
            inputClass: 'form-button'
          }"
          @submit="handleSubmit($event)"
          v-if="!success"
        >
          <FormKit type="text" label="Name" name="name" validation="required" />
          <FormKit type="email" label="Email" name="email" validation="required|email" />
          <FormKit type="textarea" label="Comments" name="comments" validation="required" />
          <FormKit
            type="checkbox"
            name="botcheck"
            label="Leave this blank"
            outer-class="botcheck"
            tabindex="-1"
            aria-hidden="true"
          />
          <div ref="captchaEl" class="hcaptcha"></div>
          <p v-if="error" class="form-error">{{ error }}</p>
        </FormKit>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.botcheck {
  position: absolute;
  left: -9999px;
  height: 0;
  overflow: hidden;
}

.hcaptcha {
  margin: 16px 0;
}

.form-error {
  margin-top: 16px;
}
</style>
