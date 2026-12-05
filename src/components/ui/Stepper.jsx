export default function Stepper({ steps, currentStep }) {
  return (
    <ol className="stepper" aria-label="Checkout steps">
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const status = stepNumber < currentStep ? 'done' : stepNumber === currentStep ? 'current' : 'todo';

        return (
          <li key={step.id} className={`step ${status}`}>
            <span className="step-index">{stepNumber}</span>
            <span className="step-label">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
