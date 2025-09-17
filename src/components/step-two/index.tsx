import React from "react";
type Props = {
  matrix: string[][];
  errors: { cells?: Record<string, string> };
  handleCellChange: (r: number, c: number, value: string) => void;
  goBack: () => void;
  sortMatrix: () => void;
};
const styles = {
  "step-two-box": "w-fit flex flex-col gap-5",
  "step-two-title": "font-medium ",
  table: "border-collapse",
  "table-row": "flex items-stretch",
  "table-cell": "border p-2 sm:w-30 w-20",
  "input-cell": "border px-2 py-1  text-center w-full mb-auto",
  "error-text-cell": "text-red-500 text-xs mt-2 text-wrap",
  "action-button-box": " flex justify-center gap-3",
  "back-button": "border px-4 py-2 rounded",
  "sort-button": "bg-[#bf1650] text-white px-4 py-2 rounded",
};
const StepTwo: React.FC<Props> = (props) => {
  const { matrix, errors, handleCellChange, goBack, sortMatrix } = props;
  return (
    <div className={styles["step-two-box"]}>
      <h3 className={styles["step-two-title"]}>مقادیر ماتریس را وارد کنید</h3>
      <table className={styles["table"]}>
        <tbody>
          {matrix.map((row, rIdx) => (
            <tr key={rIdx} className={styles["table-row"]}>
              {row.map((val, cIdx) => {
                const key = `${rIdx}-${cIdx}`;
                const err = errors.cells?.[key];
                return (
                  <td key={cIdx} className={styles["table-cell"]}>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) =>
                        handleCellChange(rIdx, cIdx, e.target.value)
                      }
                      className={styles["input-cell"]}
                    />
                    {err && <p className={styles["error-text-cell"]}>{err}</p>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles["action-button-box"]}>
        <button onClick={goBack} className={styles["back-button"]}>
          بازگشت
        </button>
        <button onClick={sortMatrix} className={styles["sort-button"]}>
          مرتب‌سازی
        </button>
      </div>
    </div>
  );
};

export default StepTwo;
