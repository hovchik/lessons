/** Formula with subscript digits and superscript charges: "SO4^2-" → SO₄²⁻. */
export function chemText(f: string) {
  const [body, charge] = f.split("^");
  const sub = body.replace(/(?<=[A-Za-z)\]])(\d+)/g, (d) => d.replace(/\d/g, (c) => "₀₁₂₃₄₅₆₇₈₉"[Number(c)]));
  const sup = (charge ?? "").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).replace("+", "⁺").replace("-", "⁻");
  return sub + sup;
}
