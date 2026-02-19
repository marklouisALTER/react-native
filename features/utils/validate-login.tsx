
export function validate(email: string, password: string, setErrors: (errors: any) => void) {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Enter a valid email.";
    if (!password) newErrors.password = "Password is required.";
    else if (password.length < 6) newErrors.password = "At least 6 characters required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }