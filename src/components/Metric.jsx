import React from "react";
import PropTypes from "prop-types";

const Metric = React.memo(function Metric({ label, value, sub }) {
    return (
        <div className="rounded-2xl bg-white dark:bg-neutral-800 shadow p-4 border border-neutral-200 dark:border-neutral-700 transition-colors">
            <div className="text-sm text-neutral-500 dark:text-neutral-400">{label}</div>
            <div className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">{value}</div>
            {sub && <div className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">{sub}</div>}
        </div>
    );
});

Metric.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    sub: PropTypes.string,
};

export default Metric;

