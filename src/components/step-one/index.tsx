import React from "react";
type Props = {
  rows: string;
  cols: string;
  errors: { rows?: string; cols?: string };
  onRowsChange: (v: string) => void;
  onColsChange: (v: string) => void;
  createMatrix: () => void;
  resetAll: () => void;
};
const styles = {
  "step-one-box": "flex flex-col  w-full   gap-4  sm:w-90",
  "create-button": "bg-[#bf1650] text-white px-4 py-2 rounded w-full mt-7",
  "error-text": "text-red-500 text-sm",
};
const StepOne: React.FC<Props> = (props) => {
  const { rows, cols, errors, onRowsChange, onColsChange, createMatrix } =
    props;
  return (
    <div className={styles["step-one-box"]}>
      <label>تعداد سطرها :</label>
      <input value={rows} onChange={(e) => onRowsChange(e.target.value)} />
      {errors.rows && <p className={styles["error-text"]}>{errors.rows}</p>}

      <label>تعداد ستون‌ها :</label>
      <input value={cols} onChange={(e) => onColsChange(e.target.value)} />
      {errors.cols && <p className={styles["error-text"]}>{errors.cols}</p>}
      <button
        disabled={!cols || !rows}
        onClick={createMatrix}
        className={styles["create-button"]}
      >
        ساخت جدول
      </button>
    </div>
  );
};

export default StepOne;
