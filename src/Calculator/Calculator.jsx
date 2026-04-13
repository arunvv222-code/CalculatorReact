import React from 'react'

import style from "./Calculator.module.css"

function Calculator() {
    return (
        <div>
            <div className={style.calc - wrapper}>
                <div className="calculator">

                    {/* <!-- Display --> */}
                    <div className="display">
                        <span className={style.DisplayLabel}>CALC</span>
                        <div className="mode-dots">
                            <div className="mode-dot active"></div>
                            <div className="mode-dot"></div>
                            <div className="mode-dot"></div>
                        </div>
                        <div className="expression" id="expression">0 + 0</div>
                        <div className="result" id="result"></div>
                    </div>

                    {/* <!-- Button Grid --> */}
                    <div className="btn-grid">

                        {/* <!-- Row 1: Functions --> */}
                        <button className="btn btn-fn" id="btn-ac" onclick="clearbox()">AC</button>
                        <button className="btn btn-fn" id="btn-sign">+/−</button>
                        <button className="btn btn-fn" id="btn-percent">%</button>
                        <button className="btn btn-op" id="btn-div">÷</button>

                        {/* <!-- Row 2 --> */}
                        <button className="btn btn-num" id="btn-7" onclick="llivescreen('7')">7</button>
                        <button className="btn btn-num" id="btn-8" onclick="llivescreen('8')" >8</button>
                        <button className="btn btn-num" id="btn-9" onclick="llivescreen('9')">9</button>
                        <button className="btn btn-op" id="btn-mul" onclick="llivescreen('*')">×</button>

                        {/* <!-- Row 3 --> */}
                        <button className="btn btn-num" id="btn-4" onclick="llivescreen('4')">4</button>
                        <button className="btn btn-num" id="btn-5" onclick="llivescreen('5')">5</button>
                        <button className="btn btn-num" id="btn-6" onclick="llivescreen('6')">6</button>
                        <button className="btn btn-op" id="btn-sub" onclick="llivescreen('-')">−</button>

                        {/* <!-- Row 4 --> */}
                        <button className="btn btn-num" id="btn-1" onclick="llivescreen('1')">1</button>
                        <button className="btn btn-num" id="btn-2" onclick="llivescreen('2')">2</button>
                        <button className="btn btn-num" id="btn-3" onclick="llivescreen('3')">3</button>
                        <button className="btn btn-op" id="btn-add" onclick="llivescreen('+')">+</button>

                        {/* <!-- Row 5 --> */}
                        <button className="btn btn-num btn-zero" id="btn-0" onclick="llivescreen('0')">0</button>
                        <button className="btn btn-num" id="btn-dot" onclick="llivescreen('.')">
                            <span className="dot-icon"></span>
                        </button>
                        <button className="btn btn-eq" id="btn-eq" onclick="evaluateExpression()">=</button>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Calculator