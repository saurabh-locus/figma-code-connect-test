type ButtonProps = {
  label: string
}

export default function Button({ label }: ButtonProps) {
  return (
    <button
      style={{
        padding: "10px 16px",
        background: "#2563EB",
        color: "white",
        borderRadius: "8px",
        border: "none",
        cursor: "pointer"
      }}
    >
      {label}
    </button>
  )
}
