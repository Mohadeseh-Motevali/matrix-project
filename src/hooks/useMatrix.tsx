import { useState } from "react";

type Errors = {
  rows?: string;
  cols?: string;
  cells?: Record<string, string>;
};

export const useMatrix = () => {
  const [step, setStep] = useState(1);
  const [rows, setRows] = useState<string>("");
  const [cols, setCols] = useState<string>("");
  const [matrix, setMatrix] = useState<string[][]>([]);
  const [result, setResult] = useState<number[][]>([]);
  const [errors, setErrors] = useState<Errors>({});

  // helper: بررسی عدد صحیح
  const isInteger = (val: string) => /^-?\d+$/.test(val.trim());

  // تغییر مقدار سطر - دریافت event از input
  const handleRowsChange = (value: string) => {
    setRows(value);

    if (value.trim() === "") {
      setErrors((p) => ({ ...p, rows: "لطفاً تعداد سطرها را وارد کنید" }));
    } else if (!isInteger(value)) {
      setErrors((p) => ({ ...p, rows: "فقط عدد صحیح وارد کنید" }));
    } else if (Number(value) < 3) {
      setErrors((p) => ({ ...p, rows: "حداقل مقدار ۳ است" }));
    } 
    else {
      setErrors((p) => {
        const copy = { ...p };
        delete copy.rows;
        return copy;
      });
    }
  };

  // تغییر مقدار ستون - دریافت event از input
  const handleColsChange = (value: string) => {
    setCols(value);

    if (value.trim() === "") {
      setErrors((p) => ({ ...p, cols: "لطفاً تعداد ستون‌ها را وارد کنید" }));
    } else if (!isInteger(value)) {
      setErrors((p) => ({ ...p, cols: "فقط عدد صحیح وارد کنید" }));
    } else if (Number(value) < 3) {
      setErrors((p) => ({ ...p, cols: "حداقل مقدار ۳ است" }));
    } else {
      setErrors((p) => {
        const copy = { ...p };
        delete copy.cols;
        return copy;
      });
    }
  };

  // ساخت ماتریس
  const createMatrix = () => {
    if (errors.rows || errors.cols) return;

    const rowsNum = Number(rows);
    const colsNum = Number(cols);

    const temp = Array.from({ length: rowsNum }, () =>
      Array.from({ length: colsNum }, () => "")
    );

    setMatrix(temp);
    setResult([]);
    setErrors({});
    setStep(2);
  };

  // تغییر سلول - دریافت event از input
  const handleCellChange = (r: number, c: number, value: string) => {
    const newMatrix = [...matrix];
    newMatrix[r][c] = value;
    setMatrix(newMatrix);

    const key = `${r}-${c}`;
    setErrors((prev) => {
      const cells = { ...(prev.cells || {}) };

      if (value.trim() === "") {
        cells[key] = "این فیلد الزامی است";
      } else if (!isInteger(value)) {
        cells[key] = "فقط عدد صحیح وارد کنید";
      } else {
        delete cells[key];
      }

      return {
        ...prev,
        cells: Object.keys(cells).length > 0 ? cells : undefined,
      };
    });
  };

  // مرتب‌سازی
const sortMatrix = () => {
  // جمع‌آوری خطاهای جدید
  const newCellErrors: Record<string, string> = {};
  const isInteger = (s: string) => /^-?\d+$/.test(s.trim());

  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      const val = matrix[i][j];
      const key = `${i}-${j}`;

      if (val.trim() === "") {
        newCellErrors[key] = "پر کردن این فیلد الزامی است";
      } else if (!isInteger(val)) {
        newCellErrors[key] = "فقط عدد صحیح وارد کنید";
      }
    }
  }

  // اگر حتی یک خطا وجود داشت، متوقف شو
  if (Object.keys(newCellErrors).length > 0) {
    setErrors((prev) => ({ ...prev, cells: newCellErrors }));
    return;
  }

  // همه‌چی معتبره → تبدیل و مرتب‌سازی
  const numeric = matrix.map((row) => row.map((v) => Number(v.trim())));

  const sorted = numeric.map((row, idx) =>
    idx % 2 === 0
      ? [...row].sort((a, b) => a - b)
      : [...row].sort((a, b) => b - a)
  );

  setResult(sorted);
  setStep(3);
};

  // بازگشت
  const goBack = () => setStep((s) => Math.max(1, s - 1));

  // ریست
  const resetAll = () => {
    setStep(1);
    setRows("");
    setCols("");
    setMatrix([]);
    setResult([]);
    setErrors({});
  };

  return {
    step,
    rows,
    cols,
    matrix,
    result,
    errors,
    handleRowsChange,
    handleColsChange,
    handleCellChange,
    createMatrix,
    sortMatrix,
    goBack,
    resetAll,
  };
};
