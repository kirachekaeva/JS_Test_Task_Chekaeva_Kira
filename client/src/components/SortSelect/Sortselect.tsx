import React from 'react';
import styles from './SortSelect.module.css';

type SortField = 'name' | 'email' | 'group';

interface SortSelectProps {
    value: SortField;
    onChange: (field: SortField) => void;
}

export const SortSelect: React.FC<SortSelectProps> = ({ value, onChange }) => {
    return (
        <div className={styles.sort_controls}>
            <label htmlFor="sort-select" className={`${styles.sort_label} text-24-med`}>
                Сортировать по:
            </label>
            <select
                id="sort-select"
                className={`${styles.sort_select} text-24-reg`}
                value={value}
                onChange={(e) => {
                    const val = e.target.value;
                    if (val === 'name' || val === 'email' || val === 'group') {
                        onChange(val);
                    }
                }}
            >
                <option value="name" className={`${styles.sort_option} text-24-reg`}>Имени</option>
                <option value="email" className={`${styles.sort_option} text-24-reg`}>Email</option>
                <option value="group" className={`${styles.sort_option} text-24-reg`}>Группе</option>
            </select>
        </div>
    );
};