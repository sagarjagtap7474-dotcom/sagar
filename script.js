// Set current year in footer
const yearElement = document.getElementById("year")
if (yearElement) {
  yearElement.textContent = new Date().getFullYear()
}

// Mobile menu toggle
const navToggle = document.getElementById("nav-toggle")
const nav = document.getElementById("nav")

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open")
  })

  // Close menu when navigation link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open")
    })
  })

  // Close menu on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") nav.classList.remove("open")
  })
}

// Contact form handling
const form = document.getElementById("contact-form")
const formMsg = document.getElementById("form-msg")

if (form && formMsg) {
  form.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()

    // Validate form
    if (!name || !email || !message) {
      formMsg.textContent = "Please fill in all fields."
      formMsg.style.color = "#e74c3c"
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      formMsg.textContent = "Please enter a valid email address."
      formMsg.style.color = "#e74c3c"
      return
    }

    // Simulate form submission (in production, this would send to a backend)
    formMsg.textContent = "Message sent successfully! I'll get back to you soon."
    formMsg.style.color = "#2ecc71"
    form.reset()

    setTimeout(() => {
      formMsg.textContent = ""
    }, 5000)
  })
}
