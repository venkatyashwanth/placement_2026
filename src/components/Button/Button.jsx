import styles from "./Button.module.css";
export default function Button({ variant = "primary", size = "md", loading, children, ...props }) {
    const className = `
        ${styles.btn} 
        ${styles[variant]} 
        ${styles[size]} 
        ${loading ? styles.loading : ""}`;
    return (
        <button
            className={className}
            disabled={loading}
            {...props}
        >
            {loading? "Loading...": children}
        </button>
    )
}