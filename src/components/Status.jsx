export function Loading({ text = 'Loading…' }) {
  return <p className="status" role="status">{text}</p>;
}

export function ErrorMessage({ message }) {
  return <p className="status error" role="alert">Something went wrong: {message}</p>;
}
