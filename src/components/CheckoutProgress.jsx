import { Check, ShoppingBag, ClipboardCheck, PartyPopper } from 'lucide-react';
import '../styles/CheckoutProgress.css';

const STEPS = [
  { id: 'cart', label: 'Cart', Icon: ShoppingBag },
  { id: 'checkout', label: 'Checkout', Icon: ClipboardCheck },
  { id: 'confirmation', label: 'Confirmation', Icon: PartyPopper },
];

function CheckoutProgress({ currentStep = 'checkout' }) {
  const activeIndex = Math.max(
    0,
    STEPS.findIndex((step) => step.id === currentStep)
  );

  return (
    <nav className="checkout-progress" aria-label="Checkout progress">
      <ol className="checkout-progress-list">
        {STEPS.map((step, index) => {
          const isCompleted =
            index < activeIndex ||
            (currentStep === 'confirmation' && index === activeIndex);
          const isCurrent = index === activeIndex && currentStep !== 'confirmation';
          const StepIcon = step.Icon;

          return (
            <li
              key={step.id}
              className={`checkout-progress-step ${
                isCompleted ? 'is-completed' : ''
              } ${isCurrent ? 'is-current' : ''}`}
              aria-current={index === activeIndex ? 'step' : undefined}
            >
              <div className="progress-step-node">
                <span className="progress-step-circle" aria-hidden="true">
                  {isCompleted ? (
                    <Check size={16} strokeWidth={2.5} />
                  ) : (
                    <StepIcon size={16} strokeWidth={2} />
                  )}
                </span>
                <span className="progress-step-label">{step.label}</span>
              </div>

              {index < STEPS.length - 1 && (
                <span
                  className={`progress-step-connector ${
                    index < activeIndex ? 'is-active' : ''
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default CheckoutProgress;
