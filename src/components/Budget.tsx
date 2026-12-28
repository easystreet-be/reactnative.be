import { useState } from "react";

const euros = new Intl.NumberFormat("en-BE", {
  style: "currency",
  currency: "EUR",
});
const labels = [
  "Build and launch (€)",
  "Monthly running costs (€)",
  "Other first-year costs (€)",
];

function amount(input: string) {
  const value = input.trim().replace(",", ".");
  if (!/^\d{1,10}([.]\d{1,2})?$/.test(value)) return null;
  return Math.round(Number(value) * 100);
}

export default function Budget() {
  const [values, setValues] = useState(["", "", ""]);
  const [build, monthly, other] = values.map(amount);
  const total =
    build === null || monthly === null || other === null
      ? null
      : build + 12 * monthly + other;
  return (
    <section className="budget" aria-labelledby="budget-title">
      <h2 id="budget-title">Check a first-year quote</h2>
      <p id="budget-help">
        Enter your supplier’s figures on the same VAT basis. Use 0 for costs
        you’ve ruled out. Leave unknown amounts blank.
      </p>
      {labels.map((label, index) => {
        const invalid =
          !!values[index].trim() && amount(values[index]) === null;
        return (
          <div key={label}>
            <label>
              {label}
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder="€"
                value={values[index]}
                aria-invalid={invalid}
                aria-describedby={
                  invalid ? "amount-error-" + index : "budget-help"
                }
                onChange={(event) =>
                  setValues(
                    values.map((value, i) =>
                      i === index ? event.target.value : value
                    )
                  )
                }
              />
            </label>
            {invalid && (
              <p className="error" id={"amount-error-" + index}>
                Use a positive amount or 0, with up to two decimals and no
                thousands separator.
              </p>
            )}
          </div>
        );
      })}
      <output aria-live="polite">
        {total === null
          ? "Fill in all three amounts to see the total."
          : "First year including launch · " + euros.format(total / 100)}
      </output>
    </section>
  );
}
