function Footer() {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content p-6 mt-auto">
      <p className="text-sm opacity-70">
        &copy; {new Date().getFullYear()} HubCord — a community project.
      </p>
    </footer>
  )
}

export default Footer