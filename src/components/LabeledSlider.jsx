import React, { useId, useCallback } from "react";
import PropTypes from "prop-types";
import { Slider } from "./ui/slider";
import { Input } from "./ui/input";

const LabeledSlider = React.memo(function LabeledSlider({ label, min, max, step, value, onChange }) {
    const id = useId();

    const handleNumberChange = useCallback(
        (e) => onChange(parseFloat(e.target.value || "0")),
        [onChange]
    );

    const handleSliderChange = useCallback(
        (vals) => onChange(vals[0]),
        [onChange]
    );

    return (
        <div className="rounded-2xl border p-4 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 transition-colors">
            <div className="flex items-center justify-between mb-3 gap-3">
                <label htmlFor={id} className="text-sm text-neutral-600 dark:text-neutral-400">
                    {label}
                </label>
                <Input
                    id={id}
                    type="number"
                    className="w-28 h-9"
                    value={value}
                    onChange={handleNumberChange}
                    aria-label={label}
                />
            </div>
            <Slider
                min={min}
                max={max}
                step={step}
                value={[value]}
                onValueChange={handleSliderChange}
                aria-label={label}
            />
        </div>
    );
});

LabeledSlider.propTypes = {
    label: PropTypes.string.isRequired,
    min: PropTypes.number.isRequired,
    max: PropTypes.number.isRequired,
    step: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
    onChange: PropTypes.func.isRequired,
};

export default LabeledSlider;

