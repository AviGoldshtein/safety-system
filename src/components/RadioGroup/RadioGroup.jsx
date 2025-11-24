import styles from "./RadioGroup.module.css";

export default function RadioGroup({ options, value, onChange, name }) {

  return (
    <div className={styles.mydict}>
      <div>
        {options.map((opt, i) => (
          <label key={i}>
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={(e) => onChange(e.target.value)}
            />
            <span>{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
