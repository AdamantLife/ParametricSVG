import { evaluateEquation } from "../equations.js";
import { ParametricSVG } from "../parametricsvg.js";

function testPSVGSubstitutions(){
    let svg = {
        equations: {"a": 10},
        svgcomponents: [
            {
                type: "circle",
                id: "mycircle",
                cx: 50,
                cy: 75,
                r: 40,
                attributes: {}
            },
            {
                type: "rect",
                x: "@mycircle.cx",
                y: "@mycircle.cy",
                width: "@mycircle.r",
                height: "@mycircle.r * 2",
                attributes: {}
            }
        ],
        attributes: {}
    };
    let result = ParametricSVG.parseJSON(svg, evaluateEquation);
    console.log(result);
}

testPSVGSubstitutions();
