import React from "react";

type Props = {
  result: number[][];
  goBack: () => void;
  resetAll: () => void;
};

const styles = {
  "step-three-box": "w-fit flex flex-col gap-5",
  "step-three-title": "font-medium ",
  table: "border-collapse",
  "table-row": "flex items-stretch",
  "table-cell": "border p-2 sm:w-30 w-20",
  "action-button-box": " flex justify-center gap-3",
  "back-button": "border px-4 py-2 rounded",
  "sort-button": "bg-[#bf1650] text-white px-4 py-2 rounded",
};

const StepThree: React.FC<Props> = (props) => {
  const { result, goBack, resetAll } = props;
  return (
    <div className={styles["step-three-box"]}>
      <h3 className={styles["step-three-title"]}>نتیجه</h3>
      <table style={{ direction: "ltr" }} className={styles["table-row"]}>
        <tbody>
          {result.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((val, cIdx) => (
                <td key={cIdx} className={styles["table-cell"]}>
                  {val}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles["action-button-box"]}>
        <button onClick={goBack} className={styles["back-button"]}>
          بازگشت
        </button>
        <button onClick={resetAll} className={styles["sort-button"]}>
          شروع مجدد
        </button>
      </div>
    </div>
  );
};

export default StepThree;
