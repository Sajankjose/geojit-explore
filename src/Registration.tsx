import React, { useState } from "react";
import { activate, find, register, type Employee } from "./store";
import { asset, Icon, Label, Link } from "./ui";
const offices = [
  "Kochi",
  "Bengaluru",
  "Chennai",
  "Hyderabad",
  "Mumbai",
  "New Delhi",
  "Thiruvananthapuram",
  "Other location",
];
const departments = [
  "Marketing",
  "Human Resources",
  "Technology",
  "Operations",
  "Branch Services",
  "Compliance",
  "Research",
  "Other department",
];
function SearchField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <label>
      {label}
      <input
        required
        name={name}
        list={name + "-choices"}
        placeholder={"Search or enter " + label.toLowerCase()}
        maxLength={80}
      />
      <datalist id={name + "-choices"}>
        {options.map((o) => (
          <option key={o} value={o} />
        ))}
      </datalist>
    </label>
  );
}
export function Registration({
  returning,
  onAccess,
}: {
  returning: boolean;
  onAccess: (p: Employee) => void;
}) {
  const [error, setError] = useState("");
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const val = (key: string) => String(f.get(key) || "").trim();
    try {
      if (returning) {
        const p = find(val("email"));
        if (!p)
          throw Error("No local profile found for this email on this browser.");
        activate(p);
        onAccess(p);
        return;
      }
      const details = {
        name: val("name"),
        email: val("email"),
        mobile: val("mobile"),
        location: val("location"),
        department: val("department"),
      };
      if (Object.values(details).some((v) => !v))
        throw Error("Please complete every field.");
      if (
        !/^\+?[\d ()-]+$/.test(details.mobile) ||
        !/^\d{10,15}$/.test(details.mobile.replace(/\D/g, ""))
      )
        throw Error("Enter a mobile number with 10 to 15 digits.");
      onAccess(register(details));
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your profile on this device.",
      );
    }
  }
  return (
    <div className="registration">
      <div className="reg-cover">
        <Label>Employee learning journey</Label>
        <h1>
          Becoming a<br />
          <em>Geojitian.</em>
        </h1>
        <p>
          Five days to find your feet, meet your organisation and discover where
          you can grow.
        </p>
        <img src={asset("art/welcome.webp")} alt="Illustration of colleagues meeting on their first day" />
      </div>
      <section className="regform">
        <Label>
          <Icon name="compass" /> Geojit Explorer
        </Label>
        <h2>{returning ? "Welcome back." : "Create your profile"}</h2>
        <p>
          {returning
            ? "Enter your email to reopen your learning trail on this browser."
            : "Tell us a little about yourself to begin your trail."}
        </p>
        <form onSubmit={submit}>
          {!returning && (
            <label>
              Full name
              <input
                required
                name="name"
                autoComplete="name"
                maxLength={100}
                placeholder="Your full name"
              />
            </label>
          )}
          <label>
            Email address
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={254}
            />
          </label>
          {!returning && (
            <>
              <label>
                Mobile number
                <input
                  required
                  type="tel"
                  name="mobile"
                  autoComplete="tel"
                  placeholder="Your mobile number"
                  maxLength={22}
                />
              </label>
              <SearchField
                name="location"
                label="Work location"
                options={offices}
              />
              <SearchField
                name="department"
                label="Department"
                options={departments}
              />
            </>
          )}
          <small>
            Local demo · Use sample details. Profiles are accessible by email on
            this browser.
          </small>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="primary">
            {returning ? "Open my trail" : "Begin my journey"}
          </button>
        </form>
        <Link to={returning ? "register" : "return"}>
          {returning
            ? "Create a new profile"
            : "Returning employee? Open your trail"}
        </Link>
      </section>
    </div>
  );
}
