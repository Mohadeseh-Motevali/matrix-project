import React from "react";
import { useMatrix } from "./hooks/useMatrix";
import StepOne from "./components/step-one";
import StepTwo from "./components/step-two";
import StepThree from "./components/step-three";
const App: React.FC = () => {
  const {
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
  } = useMatrix();

  return (
    <div className="box">
      <div>
        <h2>برنامه مرتب‌سازی ماتریس</h2>

        {step === 1 && (
          <StepOne
            rows={rows}
            cols={cols}
            errors={errors}
            onRowsChange={handleRowsChange}
            onColsChange={handleColsChange}
            createMatrix={createMatrix}
            resetAll={resetAll}
          />
        )}

        {step === 2 && (
          <StepTwo
            matrix={matrix}
            errors={errors}
            handleCellChange={handleCellChange}
            goBack={goBack}
            sortMatrix={sortMatrix}
          />
        )}

        {step === 3 && (
          <StepThree result={result} goBack={goBack} resetAll={resetAll} />
        )}
      </div>
    </div>
  );
};

export default App;
