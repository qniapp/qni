import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm, symlink, cp } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { test } from 'node:test'

const command = resolve('scripts/compose-introduction.mjs')
const introImages = [
  'images/search_linear.svg',
  'images/search_quantum.svg',
  'images/public_key_crypto.svg',
  'images/factoring_time.svg',
  'images/introduction/qni_screenshot_grover.png',
]
const qpuImages = ['images/qpu_cpu_roles.svg', 'images/qpu_gpu_vs_qpu.svg']
const fasterImages = [
  'images/what_qpu_do_faster/qpu_matrix_and_state.svg',
  'images/what_qpu_do_faster/qpu_measurement_prob.svg',
]
const circuitImages = [
  'images/quantum-circuit/feynman_full_adder.png',
  'images/quantum-circuit/quantum_circuit_diagram_example.png',
  'images/quantum-circuit/circuit_matrix_bridge.svg',
]
const qniIntroImages = [
  'images/qni-intro/qni_live_programming.gif',
  'images/qni-intro/qni_step_execution.gif',
]
const pBitImages = ['images/p-bit/probability_data_encoding.svg']
const enImages = [
  'images/en/search_linear.svg',
  'images/en/qpu_cpu_roles.svg',
  'images/en/what_qpu_do_faster/qpu_matrix_and_state.svg',
  'images/en/quantum-circuit/circuit_matrix_bridge.svg',
  'images/en/p-bit/probability_data_encoding.svg',
]
const zhImages = [
  'images/zh-cn/search_linear.svg',
  'images/zh-cn/qpu_cpu_roles.svg',
  'images/zh-cn/what_qpu_do_faster/qpu_matrix_and_state.svg',
  'images/zh-cn/quantum-circuit/circuit_matrix_bridge.svg',
  'images/zh-cn/p-bit/probability_data_encoding.svg',
]
const sharedAssets = [
  '_astro/index.js',
  'qni-webgpu/qni-web_bg.wasm',
  'qni-webgpu/qni-embed-error.mjs',
  'qni-favicon.ico',
  'mathjax/tex-chtml.js',
]
const imageAssets = [
  ...introImages,
  ...qpuImages,
  ...fasterImages,
  ...circuitImages,
  ...qniIntroImages,
  ...pBitImages,
  ...enImages,
  ...zhImages,
]
const assets = [...sharedAssets, ...imageAssets]

const introduction = `<h1>new introduction</h1>${introImages
  .map((file, i) => `<img src="${['/qni/', './', ''][i % 3]}${file}?v=2#diagram">`)
  .join('')}<img src="images/missing.png">`
const qpuPage = `<h1>QPU とは</h1>${qpuImages.map((file) => `<img src="/qni/${file}">`).join('')}`
const fasterPage = `<h1>QPU は何が得意?</h1>${fasterImages
  .map((file) => `<img src="/qni/${file}">`)
  .join('')}`
const circuitPage = `<h1>量子回路</h1>${circuitImages
  .map((file) => `<img src="/qni/${file}">`)
  .join('')}`
const qniIntroPage = `<h1>Qni 入門</h1>${qniIntroImages
  .map((file) => `<img src="/qni/${file}">`)
  .join('')}`
const pBitPage = `<h1>確率的ビット</h1>${pBitImages
  .map((file) => `<img src="/qni/${file}">`)
  .join('')}`
const superpositionPage = '<h1>重ね合わせ状態</h1>'
const qubitPage = '<h1>量子ビット</h1>'
const phasePage = '<h1>位相</h1>'
const circleNotationPage = '<h1>状態ベクトル表示</h1>'
const cpuVsQpuPage = '<h1>CPU 命令との違い</h1>'
const xGatePage = '<h1>X ゲート (量子 NOT)</h1>'
const hGatePage = '<h1>H ゲート (アダマール)</h1>'
const quantumInterferencePage = '<h1>量子干渉</h1>'
const phaseGatePage = '<h1>PHASE ゲート</h1>'
const writeOpPage = '<h1>WRITE 命令</h1>'
const measurementOpPage = '<h1>MEASUREMENT 命令</h1>'
const noCloningPage = '<h1>量子複製不可能定理</h1>'
const gateCombinationPage = '<h1>組み合わせゲート</h1>'
const amplitudeProbabilityPage = '<h1>振幅の長さと確率</h1>'
const globalRelativePhasePage = '<h1>全体位相と相対位相</h1>'
const basisInnerProductPage = '<h1>基底と内積</h1>'
const matrixAdjointPage = '<h1>行列と随伴</h1>'
const unitaryObservablePage = '<h1>ユニタリと観測量</h1>'
const uncertaintyPrinciplePage = '<h1>非可換性と不確定性</h1>'
const qkdPage = '<h1>量子鍵配送</h1>'
const bb84ProtocolPage = '<h1>BB84 プロトコル</h1>'
const bb84CircuitPage = '<h1>BB84 回路</h1>'
const multiQubitCirclePage = '<h1>状態ベクトル表示</h1>'
const multiQubitSuperpositionPage = '<h1>重ね合わせ状態</h1>'
const multiQubitOperationPage = '<h1>複数量子ビットでの演算</h1>'
const operatorPairPage = '<h1>演算ペア</h1>'
const randomByteGeneratorPage = '<h1>ランダムバイトジェネレータ</h1>'
const multiQubitPhaseGatePage = '<h1>PHASE ゲート</h1>'
const partialMeasurementPage = '<h1>1 ビット測定</h1>'
const swapGatePage = '<h1>SWAP ゲート</h1>'
const cnotGatePage = '<h1>CNOT ゲート</h1>'
const swapFromCnotsPage = '<h1>SWAP パズル</h1>'
const cphasePage = '<h1>CPHASE ゲート</h1>'
const entanglementPage = '<h1>量子もつれ</h1>'
const tensorProductStatePage = '<h1>積状態の振幅表</h1>'
const tensorProductGatesPage = '<h1>ゲートのテンソル積</h1>'
const entangledStatePage = '<h1>積に分けられない状態</h1>'
const disentanglePage = '<h1>もつれをほどく</h1>'
const entanglementOperationPage = '<h1>もつれを操作する</h1>'
const discriminatingBellStatesPage = '<h1>ベル状態の判別</h1>'
const superdenseCodingCircuitPage = '<h1>超密度符号化回路</h1>'
const teleportationCircuitPage = '<h1>テレポーテーション回路</h1>'
const cascadingTeleportationPage = '<h1>多段テレポーテーション</h1>'
const longDistanceEntanglementPage = '<h1>長距離間の量子もつれ</h1>'
const bellInequalityE91Page = '<h1>ベルの不等式と E91</h1>'
const incrementCircuitPage = '<h1>インクリメント回路</h1>'
const decrementCircuitPage = '<h1>デクリメント回路</h1>'
const additionCircuitPage = '<h1>足し算回路</h1>'
const subtractionCircuitPage = '<h1>引き算回路</h1>'
const multiplicationCircuitPage = '<h1>かけ算回路</h1>'
const uncomputePage = '<h1>ゴミビットとアンコンピュート</h1>'
const quantumLogicPage = '<h1>量子論理ゲート</h1>'
const superpositionQuantumLogicPage = '<h1>重ね合わせ上での論理演算</h1>'
const phaseLogicPage = '<h1>位相論理演算</h1>'
const phaseLogicCombinationPage = '<h1>位相論理演算の組合わせ</h1>'
const satPage = '<h1>充足可能性問題</h1>'
const deutschAlgorithmPage = '<h1>ドイッチュのアルゴリズム</h1>'
const deutschJozsaAlgorithmPage = '<h1>ドイッチュ＝ジョサのアルゴリズム</h1>'
const simonsAlgorithmPage = '<h1>サイモンのアルゴリズム</h1>'
const groverIamPage = '<h1>折り返し変換</h1>'
const groverIterationPage = '<h1>グローバー反復</h1>'
const multipleMarkedValuesPage = '<h1>複数の位相反転</h1>'
const groverIamIndetailPage = '<h1>折り返しの仕組み</h1>'
const readoutOfPatternsPage = '<h1>パターンの読み出し</h1>'
const inverseQftPage = '<h1>逆 QFT</h1>'
const insideTheQftPage = '<h1>QFT の内部</h1>'
const qftAdderPage = '<h1>QFT 足し算</h1>'
const eigenphasesPage = '<h1>固有位相</h1>'
const qpeCircuitPage = '<h1>量子位相推定回路</h1>'
const phaseKickbackPage = '<h1>位相キックバック</h1>'
const qpeOutputPage = '<h1>量子位相推定の出力</h1>'
const shorHspPage = '<h1>別問題に帰着する</h1>'
const shorFxPage = '<h1>a^x mod(N) の計算</h1>'
const shorRPage = '<h1>周期 r を求める</h1>'
const shorUPage = '<h1>a^x mod(N) の実装</h1>'
const shorQftPage = '<h1>周期パターンの読み出し</h1>'
const complexityClassesPage = '<h1>計算量クラスの地図</h1>'
const decoherencePage = '<h1>デコヒーレンス</h1>'
const bitFlipCodePage = '<h1>ビット反転誤り訂正</h1>'
const phaseFlipCodePage = '<h1>位相反転誤り訂正</h1>'
const noCloningProofPage = '<h1>クローン禁止定理の証明</h1>'
const enPages = {
  'en/index.html': `<h1>Getting Started</h1><img src="/qni/${enImages[0]}">`,
  'en/qpu/index.html': `<h1>What is a QPU?</h1><img src="/qni/${enImages[1]}">`,
  'en/what_qpu_do_faster/index.html': `<h1>What Are QPUs Good At?</h1><img src="/qni/${enImages[2]}">`,
  'en/quantum_circuit/index.html': `<h1>Quantum Circuits</h1><img src="/qni/${enImages[3]}">`,
  'en/qni_intro/index.html': `<h1>Getting Started with Qni</h1><img src="/qni/${qniIntroImages[0]}">`,
  'en/p_bit/index.html': `<h1>Probabilistic Bits</h1><img src="/qni/${enImages[4]}">`,
  'en/superposition/index.html': '<h1>Superposition</h1>',
  'en/qubit/index.html': '<h1>Qubits</h1>',
  'en/phase/index.html': '<h1>Phase</h1>',
  'en/circle_notation/index.html': '<h1>State Vector Notation</h1>',
  'en/cpu_vs_qpu_operations/index.html': '<h1>CPU vs. QPU Operations</h1>',
  'en/x_gate/index.html': '<h1>X Gate (Quantum NOT)</h1>',
  'en/h_gate/index.html': '<h1>H Gate</h1>',
  'en/quantum_interference/index.html': '<h1>Quantum Interference</h1>',
  'en/phase_gate/index.html': '<h1>PHASE Gate</h1>',
  'en/write_operation/index.html': '<h1>WRITE Operation</h1>',
  'en/measurement_operation/index.html': '<h1>MEASUREMENT Operation</h1>',
  'en/no_cloning_theorem/index.html': '<h1>CLONE Operation!?</h1>',
  'en/gate_combination/index.html': '<h1>Combining Gates</h1>',
  'en/amplitude_probability/index.html': '<h1>Amplitude Magnitude and Probability</h1>',
  'en/global_relative_phase/index.html': '<h1>Global and Relative Phase</h1>',
  'en/basis_inner_product/index.html': '<h1>Bases and Inner Products</h1>',
  'en/matrix_adjoint/index.html': '<h1>Matrices and Adjoints</h1>',
  'en/unitary_observable/index.html': '<h1>Unitaries and Observables</h1>',
  'en/uncertainty_principle/index.html': '<h1>Non-Commutativity and Uncertainty</h1>',
  'en/quantum_key_distribution/index.html': '<h1>Quantum Key Distribution</h1>',
  'en/bb84_protocol/index.html': '<h1>BB84 Protocol</h1>',
  'en/bb84_circuit/index.html': '<h1>BB84 Circuit</h1>',
  'en/multi_qubit_circle_notation/index.html': '<h1>State Vector Notation</h1>',
  'en/multi_qubit_superposition/index.html': '<h1>Superposition</h1>',
  'en/multi_qubit_operation/index.html': '<h1>Multi-Qubit Operations</h1>',
  'en/operator_pair/index.html': '<h1>Operation Pairs</h1>',
  'en/random_byte_generator/index.html': '<h1>Random Byte Generator</h1>',
  'en/multi_qubit_phase_gate/index.html': '<h1>PHASE Gate</h1>',
  'en/partial_measurement/index.html': '<h1>Single-Qubit Measurement</h1>',
  'en/swap_gate/index.html': '<h1>SWAP Gate</h1>',
  'en/cnot_gate/index.html': '<h1>CNOT Gate</h1>',
  'en/swap_from_cnots/index.html': '<h1>SWAP Puzzle</h1>',
  'en/cphase/index.html': '<h1>CPHASE Gate</h1>',
  'en/entanglement/index.html': '<h1>Entanglement</h1>',
  'en/tensor_product_state/index.html': '<h1>Product-State Amplitude Table</h1>',
  'en/tensor_product_gates/index.html': '<h1>Tensor Product of Gates</h1>',
  'en/entangled_state/index.html': '<h1>Non-Factorable States</h1>',
  'en/disentangle/index.html': '<h1>Disentangling</h1>',
  'en/entanglement_operation/index.html': '<h1>Operating on Entanglement</h1>',
  'en/discriminating_bell_states/index.html': '<h1>Discriminating Bell States</h1>',
  'en/superdense_coding_circuit/index.html': '<h1>Superdense Coding Circuit</h1>',
  'en/teleportation_circuit/index.html': '<h1>Teleportation Circuit</h1>',
  'en/cascading_teleportation/index.html': '<h1>Cascading Teleportation</h1>',
  'en/long_distance_entanglement/index.html': '<h1>Long-Distance Entanglement</h1>',
  'en/bell_inequality_e91/index.html': '<h1>Bell Inequality & E91</h1>',
  'en/increment_circuit/index.html': '<h1>Increment Circuit</h1>',
  'en/decrement_circuit/index.html': '<h1>Decrement Circuit</h1>',
  'en/addition_circuit/index.html': '<h1>Addition Circuit</h1>',
  'en/subtraction_circuit/index.html': '<h1>Subtraction Circuit</h1>',
  'en/multiplication_circuit/index.html': '<h1>Multiplication Circuit</h1>',
  'en/uncompute/index.html': '<h1>Garbage Qubits and Uncomputation</h1>',
  'en/quantum_logic/index.html': '<h1>Quantum Logic Gates</h1>',
  'en/superposition_quantum_logic/index.html': '<h1>Logic on Superpositions</h1>',
  'en/phase_logic/index.html': '<h1>Phase Logic</h1>',
  'en/phase_logic_combination/index.html': '<h1>Combining Phase Logic</h1>',
  'en/sat/index.html': '<h1>Satisfiability Problem (SAT)</h1>',
  'en/deutsch_algorithm/index.html': '<h1>Deutsch Algorithm</h1>',
  'en/deutsch_jozsa_algorithm/index.html': '<h1>Deutsch-Jozsa Algorithm</h1>',
  'en/simons_algorithm/index.html': '<h1>Simon Algorithm</h1>',
  'en/grover_iam/index.html': '<h1>Inversion About the Mean</h1>',
  'en/grover_iteration/index.html': '<h1>Grover Iteration</h1>',
  'en/multiple_marked_values/index.html': '<h1>Multiple Marked Values</h1>',
  'en/grover_iam_indetail/index.html': '<h1>How Reflection Works</h1>',
  'en/readout_of_patterns/index.html': '<h1>Reading Out Patterns</h1>',
  'en/inverse_qft/index.html': '<h1>Inverse QFT</h1>',
  'en/inside_the_qft/index.html': '<h1>Inside the QFT</h1>',
  'en/qft_adder/index.html': '<h1>QFT Adder</h1>',
  'en/eigenphases/index.html': '<h1>Eigenphases</h1>',
  'en/quantum_phase_estimation_circuit/index.html': '<h1>QPE Circuit</h1>',
  'en/phase_kickback/index.html': '<h1>Phase Kickback</h1>',
  'en/qpe_output/index.html': '<h1>QPE Output</h1>',
  'en/shor_hsp/index.html': '<h1>Reducing Factoring to Period Finding</h1>',
  'en/shor_fx/index.html': '<h1>Computing a^x mod N</h1>',
  'en/shor_r/index.html': '<h1>Finding the Period r</h1>',
  'en/shor_u/index.html': '<h1>Implementing a^x mod N</h1>',
  'en/shor_qft/index.html': '<h1>Reading Out the Period Pattern</h1>',
  'en/complexity_classes/index.html': '<h1>Map of Complexity Classes</h1>',
  'en/decoherence/index.html': '<h1>Decoherence</h1>',
  'en/bit_flip_code/index.html': '<h1>Bit-Flip Error Correction</h1>',
  'en/phase_flip_code/index.html': '<h1>Phase-Flip Error Correction</h1>',
  'en/no_cloning_theorem_proof/index.html': '<h1>Proof of the No-Cloning Theorem</h1>',
}
const zhPages = {
  'zh-cn/index.html': `<h1>前言</h1><img src="/qni/${zhImages[0]}">`,
  'zh-cn/qpu/index.html': `<h1>什么是 QPU？</h1><img src="/qni/${zhImages[1]}">`,
  'zh-cn/what_qpu_do_faster/index.html': `<h1>QPU 擅长什么？</h1><img src="/qni/${zhImages[2]}">`,
  'zh-cn/quantum_circuit/index.html': `<h1>量子电路</h1><img src="/qni/${zhImages[3]}">`,
  'zh-cn/qni_intro/index.html': `<h1>Qni 入门</h1><img src="/qni/${qniIntroImages[0]}">`,
  'zh-cn/p_bit/index.html': `<h1>概率比特</h1><img src="/qni/${zhImages[4]}">`,
  'zh-cn/superposition/index.html': '<h1>叠加态</h1>',
  'zh-cn/qubit/index.html': '<h1>量子比特</h1>',
  'zh-cn/phase/index.html': '<h1>相位</h1>',
  'zh-cn/circle_notation/index.html': '<h1>状态向量表示</h1>',
  'zh-cn/cpu_vs_qpu_operations/index.html': '<h1>与 CPU 指令的区别</h1>',
  'zh-cn/x_gate/index.html': '<h1>X 门（量子 NOT）</h1>',
  'zh-cn/h_gate/index.html': '<h1>H 门</h1>',
  'zh-cn/quantum_interference/index.html': '<h1>量子干涉</h1>',
  'zh-cn/phase_gate/index.html': '<h1>PHASE 门</h1>',
  'zh-cn/write_operation/index.html': '<h1>WRITE 指令</h1>',
  'zh-cn/measurement_operation/index.html': '<h1>MEASUREMENT 指令</h1>',
  'zh-cn/no_cloning_theorem/index.html': '<h1>CLONE 指令！？</h1>',
  'zh-cn/gate_combination/index.html': '<h1>组合门</h1>',
  'zh-cn/amplitude_probability/index.html': '<h1>振幅长度与概率</h1>',
  'zh-cn/global_relative_phase/index.html': '<h1>全局相位与相对相位</h1>',
  'zh-cn/basis_inner_product/index.html': '<h1>基与内积</h1>',
  'zh-cn/matrix_adjoint/index.html': '<h1>矩阵与伴随</h1>',
  'zh-cn/unitary_observable/index.html': '<h1>幺正矩阵与观测量</h1>',
  'zh-cn/uncertainty_principle/index.html': '<h1>非对易性与不确定性</h1>',
  'zh-cn/quantum_key_distribution/index.html': '<h1>量子密钥分发</h1>',
  'zh-cn/bb84_protocol/index.html': '<h1>BB84 协议</h1>',
  'zh-cn/bb84_circuit/index.html': '<h1>BB84 电路</h1>',
  'zh-cn/multi_qubit_circle_notation/index.html': '<h1>状态向量表示</h1>',
  'zh-cn/multi_qubit_superposition/index.html': '<h1>叠加态</h1>',
  'zh-cn/multi_qubit_operation/index.html': '<h1>多量子比特上的运算</h1>',
  'zh-cn/operator_pair/index.html': '<h1>运算对</h1>',
  'zh-cn/random_byte_generator/index.html': '<h1>随机字节生成器</h1>',
  'zh-cn/multi_qubit_phase_gate/index.html': '<h1>PHASE 门</h1>',
  'zh-cn/partial_measurement/index.html': '<h1>单比特测量</h1>',
  'zh-cn/swap_gate/index.html': '<h1>SWAP 门</h1>',
  'zh-cn/cnot_gate/index.html': '<h1>CNOT 门</h1>',
  'zh-cn/swap_from_cnots/index.html': '<h1>SWAP 谜题</h1>',
  'zh-cn/cphase/index.html': '<h1>CPHASE 门</h1>',
  'zh-cn/entanglement/index.html': '<h1>量子纠缠</h1>',
  'zh-cn/tensor_product_state/index.html': '<h1>积态的振幅表</h1>',
  'zh-cn/tensor_product_gates/index.html': '<h1>门的张量积</h1>',
  'zh-cn/entangled_state/index.html': '<h1>不可分解的状态</h1>',
  'zh-cn/disentangle/index.html': '<h1>解开纠缠</h1>',
  'zh-cn/entanglement_operation/index.html': '<h1>操作纠缠态</h1>',
  'zh-cn/discriminating_bell_states/index.html': '<h1>区分贝尔态</h1>',
  'zh-cn/superdense_coding_circuit/index.html': '<h1>超密集编码电路</h1>',
  'zh-cn/teleportation_circuit/index.html': '<h1>量子隐形传态电路</h1>',
  'zh-cn/cascading_teleportation/index.html': '<h1>多级隐形传态</h1>',
  'zh-cn/long_distance_entanglement/index.html': '<h1>远距离量子纠缠</h1>',
  'zh-cn/bell_inequality_e91/index.html': '<h1>贝尔不等式与 E91</h1>',
  'zh-cn/increment_circuit/index.html': '<h1>自增电路</h1>',
  'zh-cn/decrement_circuit/index.html': '<h1>自减电路</h1>',
  'zh-cn/addition_circuit/index.html': '<h1>加法电路</h1>',
  'zh-cn/subtraction_circuit/index.html': '<h1>减法电路</h1>',
  'zh-cn/multiplication_circuit/index.html': '<h1>乘法电路</h1>',
  'zh-cn/uncompute/index.html': '<h1>垃圾比特与反计算</h1>',
  'zh-cn/quantum_logic/index.html': '<h1>量子逻辑门</h1>',
  'zh-cn/superposition_quantum_logic/index.html': '<h1>叠加态上的逻辑运算</h1>',
  'zh-cn/phase_logic/index.html': '<h1>相位逻辑运算</h1>',
  'zh-cn/phase_logic_combination/index.html': '<h1>相位逻辑运算的组合</h1>',
  'zh-cn/sat/index.html': '<h1>可满足性问题（SAT）</h1>',
  'zh-cn/deutsch_algorithm/index.html': '<h1>多伊奇算法</h1>',
  'zh-cn/deutsch_jozsa_algorithm/index.html': '<h1>多伊奇-约萨算法</h1>',
  'zh-cn/simons_algorithm/index.html': '<h1>西蒙算法</h1>',
  'zh-cn/grover_iam/index.html': '<h1>均值翻折变换</h1>',
  'zh-cn/grover_iteration/index.html': '<h1>格罗弗迭代</h1>',
  'zh-cn/multiple_marked_values/index.html': '<h1>放大多个振幅</h1>',
  'zh-cn/grover_iam_indetail/index.html': '<h1>翻折的原理</h1>',
  'zh-cn/readout_of_patterns/index.html': '<h1>读取周期模式</h1>',
  'zh-cn/inverse_qft/index.html': '<h1>逆 QFT</h1>',
  'zh-cn/inside_the_qft/index.html': '<h1>QFT 的内部</h1>',
  'zh-cn/qft_adder/index.html': '<h1>QFT 加法</h1>',
  'zh-cn/eigenphases/index.html': '<h1>固有相位</h1>',
  'zh-cn/quantum_phase_estimation_circuit/index.html': '<h1>量子相位估计电路</h1>',
  'zh-cn/phase_kickback/index.html': '<h1>相位回踢</h1>',
  'zh-cn/qpe_output/index.html': '<h1>量子相位估计的输出</h1>',
  'zh-cn/shor_hsp/index.html': '<h1>归约到另一个问题</h1>',
  'zh-cn/shor_fx/index.html': '<h1>计算 a^x mod N</h1>',
  'zh-cn/shor_r/index.html': '<h1>求周期 r</h1>',
  'zh-cn/shor_u/index.html': '<h1>实现 a^x mod N</h1>',
  'zh-cn/shor_qft/index.html': '<h1>读取周期模式</h1>',
  'zh-cn/complexity_classes/index.html': '<h1>计算复杂度类的地图</h1>',
  'zh-cn/decoherence/index.html': '<h1>退相干</h1>',
  'zh-cn/bit_flip_code/index.html': '<h1>比特翻转纠错</h1>',
  'zh-cn/phase_flip_code/index.html': '<h1>相位翻转纠错</h1>',
  'zh-cn/no_cloning_theorem_proof/index.html': '<h1>不可克隆定理的证明</h1>',
}

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'qni-compose-test-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  for (const [file, content] of Object.entries({
    'old/index.html': 'old introduction',
    'old/qpu.html': 'old qpu page',
    'old/what_qpu_do_faster.html': 'old what_qpu_do_faster page',
    'old/quantum_circuit.html': 'old quantum_circuit page',
    'old/qni_intro.html': 'old qni_intro page',
    'old/p_bit.html': 'old p_bit page',
    'old/superposition.html': 'old superposition page',
    'old/qubit.html': 'old qubit page',
    'old/phase.html': 'old phase page',
    'old/circle_notation.html': 'old circle_notation page',
    'old/cpu_vs_qpu_operations.html': 'old cpu_vs_qpu_operations page',
    'old/x_gate.html': 'old x_gate page',
    'old/h_gate.html': 'old h_gate page',
    'old/quantum_interference.html': 'old quantum_interference page',
    'old/phase_gate.html': 'old phase_gate page',
    'old/write_operation.html': 'old write_operation page',
    'old/measurement_operation.html': 'old measurement_operation page',
    'old/no_cloning_theorem.html': 'old no_cloning_theorem page',
    'old/gate_combination.html': 'old gate_combination page',
    'old/amplitude_probability.html': 'old amplitude_probability page',
    'old/global_relative_phase.html': 'old global_relative_phase page',
    'old/basis_inner_product.html': 'old basis_inner_product page',
    'old/matrix_adjoint.html': 'old matrix_adjoint page',
    'old/unitary_observable.html': 'old unitary_observable page',
    'old/uncertainty_principle.html': 'old uncertainty_principle page',
    'old/quantum_key_distribution.html': 'old quantum_key_distribution page',
    'old/bb84_protocol.html': 'old bb84_protocol page',
    'old/bb84_circuit.html': 'old bb84_circuit page',
    'old/multi_qubit_circle_notation.html': 'old multi_qubit_circle_notation page',
    'old/multi_qubit_superposition.html': 'old multi_qubit_superposition page',
    'old/multi_qubit_operation.html': 'old multi_qubit_operation page',
    'old/operator_pair.html': 'old operator_pair page',
    'old/random_byte_generator.html': 'old random_byte_generator page',
    'old/multi_qubit_phase_gate.html': 'old multi_qubit_phase_gate page',
    'old/partial_measurement.html': 'old partial_measurement page',
    'old/swap_gate.html': 'old swap_gate page',
    'old/cnot_gate.html': 'old cnot_gate page',
    'old/swap_from_cnots.html': 'old swap_from_cnots page',
    'old/cphase.html': 'old cphase page',
    'old/entanglement.html': 'old entanglement page',
    'old/tensor_product_state.html': 'old tensor_product_state page',
    'old/tensor_product_gates.html': 'old tensor_product_gates page',
    'old/entangled_state.html': 'old entangled_state page',
    'old/disentangle.html': 'old disentangle page',
    'old/entanglement_operation.html': 'old entanglement_operation page',
    'old/discriminating_bell_states.html': 'old discriminating_bell_states page',
    'old/superdense_coding_circuit.html': 'old superdense_coding_circuit page',
    'old/teleportation_circuit.html': 'old teleportation_circuit page',
    'old/cascading_teleportation.html': 'old cascading_teleportation page',
    'old/long_distance_entanglement.html': 'old long_distance_entanglement page',
    'old/bell_inequality_e91.html': 'old bell_inequality_e91 page',
    'old/increment_circuit.html': 'old increment_circuit page',
    'old/decrement_circuit.html': 'old decrement_circuit page',
    'old/addition_circuit.html': 'old addition_circuit page',
    'old/subtraction_circuit.html': 'old subtraction_circuit page',
    'old/multiplication_circuit.html': 'old multiplication_circuit page',
    'old/uncompute.html': 'old uncompute page',
    'old/quantum_logic.html': 'old quantum_logic page',
    'old/superposition_quantum_logic.html': 'old superposition_quantum_logic page',
    'old/phase_logic.html': 'old phase_logic page',
    'old/phase_logic_combination.html': 'old phase_logic_combination page',
    'old/sat.html': 'old sat page',
    'old/deutsch_algorithm.html': 'old deutsch_algorithm page',
    'old/deutsch_jozsa_algorithm.html': 'old deutsch_jozsa_algorithm page',
    'old/simons_algorithm.html': 'old simons_algorithm page',
    'old/grover_iam.html': 'old grover_iam page',
    'old/grover_iteration.html': 'old grover_iteration page',
    'old/multiple_marked_values.html': 'old multiple_marked_values page',
    'old/grover_iam_indetail.html': 'old grover_iam_indetail page',
    'old/readout_of_patterns.html': 'old readout_of_patterns page',
    'old/inverse_qft.html': 'old inverse_qft page',
    'old/inside_the_qft.html': 'old inside_the_qft page',
    'old/qft_adder.html': 'old qft_adder page',
    'old/eigenphases.html': 'old eigenphases page',
    'old/quantum_phase_estimation_circuit.html': 'old quantum_phase_estimation_circuit page',
    'old/phase_kickback.html': 'old phase_kickback page',
    'old/qpe_output.html': 'old qpe_output page',
    'old/shor_hsp.html': 'old shor_hsp page',
    'old/shor_fx.html': 'old shor_fx page',
    'old/shor_r.html': 'old shor_r page',
    'old/shor_u.html': 'old shor_u page',
    'old/shor_qft.html': 'old shor_qft page',
    'old/no_cloning_theorem_proof.html': 'old no_cloning_theorem_proof page',
    'old/unsynced_page.html': 'real legacy page',
    'old/images/introduction/qni_screenshot_grover.png': 'legacy screenshot',
    'new/index.html': introduction,
    'new/qpu/index.html': qpuPage,
    'new/what_qpu_do_faster/index.html': fasterPage,
    'new/quantum_circuit/index.html': circuitPage,
    'new/qni_intro/index.html': qniIntroPage,
    'new/p_bit/index.html': pBitPage,
    'new/superposition/index.html': superpositionPage,
    'new/qubit/index.html': qubitPage,
    'new/phase/index.html': phasePage,
    'new/circle_notation/index.html': circleNotationPage,
    'new/cpu_vs_qpu_operations/index.html': cpuVsQpuPage,
    'new/x_gate/index.html': xGatePage,
    'new/h_gate/index.html': hGatePage,
    'new/quantum_interference/index.html': quantumInterferencePage,
    'new/phase_gate/index.html': phaseGatePage,
    'new/write_operation/index.html': writeOpPage,
    'new/measurement_operation/index.html': measurementOpPage,
    'new/no_cloning_theorem/index.html': noCloningPage,
    'new/gate_combination/index.html': gateCombinationPage,
    'new/amplitude_probability/index.html': amplitudeProbabilityPage,
    'new/global_relative_phase/index.html': globalRelativePhasePage,
    'new/basis_inner_product/index.html': basisInnerProductPage,
    'new/matrix_adjoint/index.html': matrixAdjointPage,
    'new/unitary_observable/index.html': unitaryObservablePage,
    'new/uncertainty_principle/index.html': uncertaintyPrinciplePage,
    'new/quantum_key_distribution/index.html': qkdPage,
    'new/bb84_protocol/index.html': bb84ProtocolPage,
    'new/bb84_circuit/index.html': bb84CircuitPage,
    'new/multi_qubit_circle_notation/index.html': multiQubitCirclePage,
    'new/multi_qubit_superposition/index.html': multiQubitSuperpositionPage,
    'new/multi_qubit_operation/index.html': multiQubitOperationPage,
    'new/operator_pair/index.html': operatorPairPage,
    'new/random_byte_generator/index.html': randomByteGeneratorPage,
    'new/multi_qubit_phase_gate/index.html': multiQubitPhaseGatePage,
    'new/partial_measurement/index.html': partialMeasurementPage,
    'new/swap_gate/index.html': swapGatePage,
    'new/cnot_gate/index.html': cnotGatePage,
    'new/swap_from_cnots/index.html': swapFromCnotsPage,
    'new/cphase/index.html': cphasePage,
    'new/entanglement/index.html': entanglementPage,
    'new/tensor_product_state/index.html': tensorProductStatePage,
    'new/tensor_product_gates/index.html': tensorProductGatesPage,
    'new/entangled_state/index.html': entangledStatePage,
    'new/disentangle/index.html': disentanglePage,
    'new/entanglement_operation/index.html': entanglementOperationPage,
    'new/discriminating_bell_states/index.html': discriminatingBellStatesPage,
    'new/superdense_coding_circuit/index.html': superdenseCodingCircuitPage,
    'new/teleportation_circuit/index.html': teleportationCircuitPage,
    'new/cascading_teleportation/index.html': cascadingTeleportationPage,
    'new/long_distance_entanglement/index.html': longDistanceEntanglementPage,
    'new/bell_inequality_e91/index.html': bellInequalityE91Page,
    'new/increment_circuit/index.html': incrementCircuitPage,
    'new/decrement_circuit/index.html': decrementCircuitPage,
    'new/addition_circuit/index.html': additionCircuitPage,
    'new/subtraction_circuit/index.html': subtractionCircuitPage,
    'new/multiplication_circuit/index.html': multiplicationCircuitPage,
    'new/uncompute/index.html': uncomputePage,
    'new/quantum_logic/index.html': quantumLogicPage,
    'new/superposition_quantum_logic/index.html': superpositionQuantumLogicPage,
    'new/phase_logic/index.html': phaseLogicPage,
    'new/phase_logic_combination/index.html': phaseLogicCombinationPage,
    'new/sat/index.html': satPage,
    'new/deutsch_algorithm/index.html': deutschAlgorithmPage,
    'new/deutsch_jozsa_algorithm/index.html': deutschJozsaAlgorithmPage,
    'new/simons_algorithm/index.html': simonsAlgorithmPage,
    'new/grover_iam/index.html': groverIamPage,
    'new/grover_iteration/index.html': groverIterationPage,
    'new/multiple_marked_values/index.html': multipleMarkedValuesPage,
    'new/grover_iam_indetail/index.html': groverIamIndetailPage,
    'new/readout_of_patterns/index.html': readoutOfPatternsPage,
    'new/inverse_qft/index.html': inverseQftPage,
    'new/inside_the_qft/index.html': insideTheQftPage,
    'new/qft_adder/index.html': qftAdderPage,
    'new/eigenphases/index.html': eigenphasesPage,
    'new/quantum_phase_estimation_circuit/index.html': qpeCircuitPage,
    'new/phase_kickback/index.html': phaseKickbackPage,
    'new/qpe_output/index.html': qpeOutputPage,
    'new/shor_hsp/index.html': shorHspPage,
    'new/shor_fx/index.html': shorFxPage,
    'new/shor_r/index.html': shorRPage,
    'new/shor_u/index.html': shorUPage,
    'new/shor_qft/index.html': shorQftPage,
    'new/complexity_classes/index.html': complexityClassesPage,
    'new/decoherence/index.html': decoherencePage,
    'new/bit_flip_code/index.html': bitFlipCodePage,
    'new/phase_flip_code/index.html': phaseFlipCodePage,
    'new/no_cloning_theorem_proof/index.html': noCloningProofPage,
    ...Object.fromEntries(Object.entries(enPages).map(([k, v]) => [`new/${k}`, v])),
    ...Object.fromEntries(Object.entries(zhPages).map(([k, v]) => [`new/${k}`, v])),
    'new/unsynced_page/index.html': 'must not publish',
    'new/app/index.html': 'diagnostic must not publish',
    'new/images/unused.png': 'unused',
    'new/favicon.svg': 'experimental icon must not publish',
    ...Object.fromEntries(assets.map((file) => [`new/${file}`, file])),
  })) {
    await mkdir(join(root, file, '..'), { recursive: true })
    await writeFile(join(root, file), content)
  }
  return root
}

async function snapshot(dir) {
  const files = await readdir(dir, { recursive: true, withFileTypes: true })
  return Object.fromEntries(
    await Promise.all(
      files
        .filter((f) => f.isFile())
        .map(async (f) => {
          const path = join(f.parentPath ?? f.path, f.name)
          return [path.slice(dir.length + 1), (await readFile(path)).toString('hex')]
        })
    )
  )
}

function compose(root) {
  return spawnSync(process.execPath, [command, join(root, 'old'), join(root, 'new')], {
    encoding: 'utf8',
  })
}

test('command syncs selected pages and referenced images while preserving unselected pages', async (t) => {
  const root = await fixture(t)
  const before = await snapshot(join(root, 'old'))
  const result = compose(root)
  assert.equal(result.status, 0, result.stderr)
  const after = await snapshot(join(root, 'old'))
  assert.equal(await readFile(join(root, 'old/index.html'), 'utf8'), introduction)
  assert.equal(await readFile(join(root, 'old/qpu.html'), 'utf8'), qpuPage)
  assert.equal(await readFile(join(root, 'old/what_qpu_do_faster.html'), 'utf8'), fasterPage)
  assert.equal(await readFile(join(root, 'old/quantum_circuit.html'), 'utf8'), circuitPage)
  assert.equal(await readFile(join(root, 'old/qni_intro.html'), 'utf8'), qniIntroPage)
  assert.equal(await readFile(join(root, 'old/p_bit.html'), 'utf8'), pBitPage)
  assert.equal(await readFile(join(root, 'old/superposition.html'), 'utf8'), superpositionPage)
  assert.equal(await readFile(join(root, 'old/qubit.html'), 'utf8'), qubitPage)
  assert.equal(await readFile(join(root, 'old/phase.html'), 'utf8'), phasePage)
  assert.equal(await readFile(join(root, 'old/circle_notation.html'), 'utf8'), circleNotationPage)
  assert.equal(await readFile(join(root, 'old/cpu_vs_qpu_operations.html'), 'utf8'), cpuVsQpuPage)
  assert.equal(await readFile(join(root, 'old/x_gate.html'), 'utf8'), xGatePage)
  assert.equal(await readFile(join(root, 'old/h_gate.html'), 'utf8'), hGatePage)
  assert.equal(
    await readFile(join(root, 'old/quantum_interference.html'), 'utf8'),
    quantumInterferencePage
  )
  assert.equal(await readFile(join(root, 'old/phase_gate.html'), 'utf8'), phaseGatePage)
  assert.equal(await readFile(join(root, 'old/write_operation.html'), 'utf8'), writeOpPage)
  assert.equal(
    await readFile(join(root, 'old/measurement_operation.html'), 'utf8'),
    measurementOpPage
  )
  assert.equal(await readFile(join(root, 'old/no_cloning_theorem.html'), 'utf8'), noCloningPage)
  assert.equal(await readFile(join(root, 'old/gate_combination.html'), 'utf8'), gateCombinationPage)
  assert.equal(
    await readFile(join(root, 'old/amplitude_probability.html'), 'utf8'),
    amplitudeProbabilityPage
  )
  assert.equal(
    await readFile(join(root, 'old/global_relative_phase.html'), 'utf8'),
    globalRelativePhasePage
  )
  assert.equal(
    await readFile(join(root, 'old/basis_inner_product.html'), 'utf8'),
    basisInnerProductPage
  )
  assert.equal(await readFile(join(root, 'old/matrix_adjoint.html'), 'utf8'), matrixAdjointPage)
  assert.equal(
    await readFile(join(root, 'old/unitary_observable.html'), 'utf8'),
    unitaryObservablePage
  )
  assert.equal(
    await readFile(join(root, 'old/uncertainty_principle.html'), 'utf8'),
    uncertaintyPrinciplePage
  )
  assert.equal(await readFile(join(root, 'old/quantum_key_distribution.html'), 'utf8'), qkdPage)
  assert.equal(await readFile(join(root, 'old/bb84_protocol.html'), 'utf8'), bb84ProtocolPage)
  assert.equal(await readFile(join(root, 'old/bb84_circuit.html'), 'utf8'), bb84CircuitPage)
  assert.equal(
    await readFile(join(root, 'old/multi_qubit_circle_notation.html'), 'utf8'),
    multiQubitCirclePage
  )
  assert.equal(
    await readFile(join(root, 'old/multi_qubit_superposition.html'), 'utf8'),
    multiQubitSuperpositionPage
  )
  assert.equal(
    await readFile(join(root, 'old/multi_qubit_operation.html'), 'utf8'),
    multiQubitOperationPage
  )
  assert.equal(await readFile(join(root, 'old/operator_pair.html'), 'utf8'), operatorPairPage)
  assert.equal(
    await readFile(join(root, 'old/random_byte_generator.html'), 'utf8'),
    randomByteGeneratorPage
  )
  assert.equal(
    await readFile(join(root, 'old/multi_qubit_phase_gate.html'), 'utf8'),
    multiQubitPhaseGatePage
  )
  assert.equal(
    await readFile(join(root, 'old/partial_measurement.html'), 'utf8'),
    partialMeasurementPage
  )
  assert.equal(await readFile(join(root, 'old/swap_gate.html'), 'utf8'), swapGatePage)
  assert.equal(await readFile(join(root, 'old/cnot_gate.html'), 'utf8'), cnotGatePage)
  assert.equal(await readFile(join(root, 'old/swap_from_cnots.html'), 'utf8'), swapFromCnotsPage)
  assert.equal(await readFile(join(root, 'old/cphase.html'), 'utf8'), cphasePage)
  assert.equal(await readFile(join(root, 'old/entanglement.html'), 'utf8'), entanglementPage)
  assert.equal(
    await readFile(join(root, 'old/tensor_product_state.html'), 'utf8'),
    tensorProductStatePage
  )
  assert.equal(
    await readFile(join(root, 'old/tensor_product_gates.html'), 'utf8'),
    tensorProductGatesPage
  )
  assert.equal(await readFile(join(root, 'old/entangled_state.html'), 'utf8'), entangledStatePage)
  assert.equal(await readFile(join(root, 'old/disentangle.html'), 'utf8'), disentanglePage)
  assert.equal(
    await readFile(join(root, 'old/entanglement_operation.html'), 'utf8'),
    entanglementOperationPage
  )
  assert.equal(
    await readFile(join(root, 'old/discriminating_bell_states.html'), 'utf8'),
    discriminatingBellStatesPage
  )
  assert.equal(
    await readFile(join(root, 'old/superdense_coding_circuit.html'), 'utf8'),
    superdenseCodingCircuitPage
  )
  assert.equal(
    await readFile(join(root, 'old/teleportation_circuit.html'), 'utf8'),
    teleportationCircuitPage
  )
  assert.equal(
    await readFile(join(root, 'old/cascading_teleportation.html'), 'utf8'),
    cascadingTeleportationPage
  )
  assert.equal(
    await readFile(join(root, 'old/long_distance_entanglement.html'), 'utf8'),
    longDistanceEntanglementPage
  )
  assert.equal(
    await readFile(join(root, 'old/bell_inequality_e91.html'), 'utf8'),
    bellInequalityE91Page
  )
  assert.equal(
    await readFile(join(root, 'old/increment_circuit.html'), 'utf8'),
    incrementCircuitPage
  )
  assert.equal(
    await readFile(join(root, 'old/decrement_circuit.html'), 'utf8'),
    decrementCircuitPage
  )
  assert.equal(await readFile(join(root, 'old/addition_circuit.html'), 'utf8'), additionCircuitPage)
  assert.equal(
    await readFile(join(root, 'old/subtraction_circuit.html'), 'utf8'),
    subtractionCircuitPage
  )
  assert.equal(
    await readFile(join(root, 'old/multiplication_circuit.html'), 'utf8'),
    multiplicationCircuitPage
  )
  assert.equal(await readFile(join(root, 'old/uncompute.html'), 'utf8'), uncomputePage)
  assert.equal(await readFile(join(root, 'old/quantum_logic.html'), 'utf8'), quantumLogicPage)
  assert.equal(
    await readFile(join(root, 'old/superposition_quantum_logic.html'), 'utf8'),
    superpositionQuantumLogicPage
  )
  assert.equal(await readFile(join(root, 'old/phase_logic.html'), 'utf8'), phaseLogicPage)
  assert.equal(
    await readFile(join(root, 'old/phase_logic_combination.html'), 'utf8'),
    phaseLogicCombinationPage
  )
  assert.equal(await readFile(join(root, 'old/sat.html'), 'utf8'), satPage)
  assert.equal(
    await readFile(join(root, 'old/deutsch_algorithm.html'), 'utf8'),
    deutschAlgorithmPage
  )
  assert.equal(
    await readFile(join(root, 'old/deutsch_jozsa_algorithm.html'), 'utf8'),
    deutschJozsaAlgorithmPage
  )
  assert.equal(await readFile(join(root, 'old/simons_algorithm.html'), 'utf8'), simonsAlgorithmPage)
  assert.equal(await readFile(join(root, 'old/grover_iam.html'), 'utf8'), groverIamPage)
  assert.equal(await readFile(join(root, 'old/grover_iteration.html'), 'utf8'), groverIterationPage)
  assert.equal(
    await readFile(join(root, 'old/multiple_marked_values.html'), 'utf8'),
    multipleMarkedValuesPage
  )
  assert.equal(
    await readFile(join(root, 'old/grover_iam_indetail.html'), 'utf8'),
    groverIamIndetailPage
  )
  assert.equal(
    await readFile(join(root, 'old/readout_of_patterns.html'), 'utf8'),
    readoutOfPatternsPage
  )
  assert.equal(await readFile(join(root, 'old/inverse_qft.html'), 'utf8'), inverseQftPage)
  assert.equal(await readFile(join(root, 'old/inside_the_qft.html'), 'utf8'), insideTheQftPage)
  assert.equal(await readFile(join(root, 'old/qft_adder.html'), 'utf8'), qftAdderPage)
  assert.equal(await readFile(join(root, 'old/eigenphases.html'), 'utf8'), eigenphasesPage)
  assert.equal(
    await readFile(join(root, 'old/quantum_phase_estimation_circuit.html'), 'utf8'),
    qpeCircuitPage
  )
  assert.equal(await readFile(join(root, 'old/phase_kickback.html'), 'utf8'), phaseKickbackPage)
  assert.equal(await readFile(join(root, 'old/qpe_output.html'), 'utf8'), qpeOutputPage)
  assert.equal(await readFile(join(root, 'old/shor_hsp.html'), 'utf8'), shorHspPage)
  assert.equal(await readFile(join(root, 'old/shor_fx.html'), 'utf8'), shorFxPage)
  assert.equal(await readFile(join(root, 'old/shor_r.html'), 'utf8'), shorRPage)
  assert.equal(await readFile(join(root, 'old/shor_u.html'), 'utf8'), shorUPage)
  assert.equal(await readFile(join(root, 'old/shor_qft.html'), 'utf8'), shorQftPage)
  assert.equal(
    await readFile(join(root, 'old/complexity_classes.html'), 'utf8'),
    complexityClassesPage
  )
  assert.equal(await readFile(join(root, 'old/decoherence.html'), 'utf8'), decoherencePage)
  assert.equal(await readFile(join(root, 'old/bit_flip_code.html'), 'utf8'), bitFlipCodePage)
  assert.equal(await readFile(join(root, 'old/phase_flip_code.html'), 'utf8'), phaseFlipCodePage)
  assert.equal(
    await readFile(join(root, 'old/no_cloning_theorem_proof.html'), 'utf8'),
    noCloningProofPage
  )
  assert.equal(await readFile(join(root, 'old/en/index.html'), 'utf8'), enPages['en/index.html'])
  assert.equal(await readFile(join(root, 'old/en/qpu.html'), 'utf8'), enPages['en/qpu/index.html'])
  assert.equal(
    await readFile(join(root, 'old/en/p_bit.html'), 'utf8'),
    enPages['en/p_bit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/circle_notation.html'), 'utf8'),
    enPages['en/circle_notation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/gate_combination.html'), 'utf8'),
    enPages['en/gate_combination/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/amplitude_probability.html'), 'utf8'),
    enPages['en/amplitude_probability/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/global_relative_phase.html'), 'utf8'),
    enPages['en/global_relative_phase/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/basis_inner_product.html'), 'utf8'),
    enPages['en/basis_inner_product/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/matrix_adjoint.html'), 'utf8'),
    enPages['en/matrix_adjoint/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/unitary_observable.html'), 'utf8'),
    enPages['en/unitary_observable/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/uncertainty_principle.html'), 'utf8'),
    enPages['en/uncertainty_principle/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/quantum_key_distribution.html'), 'utf8'),
    enPages['en/quantum_key_distribution/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/bb84_protocol.html'), 'utf8'),
    enPages['en/bb84_protocol/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/bb84_circuit.html'), 'utf8'),
    enPages['en/bb84_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multi_qubit_circle_notation.html'), 'utf8'),
    enPages['en/multi_qubit_circle_notation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multi_qubit_superposition.html'), 'utf8'),
    enPages['en/multi_qubit_superposition/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multi_qubit_operation.html'), 'utf8'),
    enPages['en/multi_qubit_operation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/operator_pair.html'), 'utf8'),
    enPages['en/operator_pair/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/random_byte_generator.html'), 'utf8'),
    enPages['en/random_byte_generator/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multi_qubit_phase_gate.html'), 'utf8'),
    enPages['en/multi_qubit_phase_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/partial_measurement.html'), 'utf8'),
    enPages['en/partial_measurement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/swap_gate.html'), 'utf8'),
    enPages['en/swap_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/cnot_gate.html'), 'utf8'),
    enPages['en/cnot_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/swap_from_cnots.html'), 'utf8'),
    enPages['en/swap_from_cnots/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/cphase.html'), 'utf8'),
    enPages['en/cphase/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/entanglement.html'), 'utf8'),
    enPages['en/entanglement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/tensor_product_state.html'), 'utf8'),
    enPages['en/tensor_product_state/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/tensor_product_gates.html'), 'utf8'),
    enPages['en/tensor_product_gates/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/entangled_state.html'), 'utf8'),
    enPages['en/entangled_state/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/disentangle.html'), 'utf8'),
    enPages['en/disentangle/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/entanglement_operation.html'), 'utf8'),
    enPages['en/entanglement_operation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/discriminating_bell_states.html'), 'utf8'),
    enPages['en/discriminating_bell_states/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/superdense_coding_circuit.html'), 'utf8'),
    enPages['en/superdense_coding_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/teleportation_circuit.html'), 'utf8'),
    enPages['en/teleportation_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/cascading_teleportation.html'), 'utf8'),
    enPages['en/cascading_teleportation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/long_distance_entanglement.html'), 'utf8'),
    enPages['en/long_distance_entanglement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/bell_inequality_e91.html'), 'utf8'),
    enPages['en/bell_inequality_e91/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/increment_circuit.html'), 'utf8'),
    enPages['en/increment_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/decrement_circuit.html'), 'utf8'),
    enPages['en/decrement_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/addition_circuit.html'), 'utf8'),
    enPages['en/addition_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/subtraction_circuit.html'), 'utf8'),
    enPages['en/subtraction_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multiplication_circuit.html'), 'utf8'),
    enPages['en/multiplication_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/uncompute.html'), 'utf8'),
    enPages['en/uncompute/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/quantum_logic.html'), 'utf8'),
    enPages['en/quantum_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/superposition_quantum_logic.html'), 'utf8'),
    enPages['en/superposition_quantum_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/phase_logic.html'), 'utf8'),
    enPages['en/phase_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/phase_logic_combination.html'), 'utf8'),
    enPages['en/phase_logic_combination/index.html']
  )
  assert.equal(await readFile(join(root, 'old/en/sat.html'), 'utf8'), enPages['en/sat/index.html'])
  assert.equal(
    await readFile(join(root, 'old/zh-cn/index.html'), 'utf8'),
    zhPages['zh-cn/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/qni_intro.html'), 'utf8'),
    zhPages['zh-cn/qni_intro/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/p_bit.html'), 'utf8'),
    zhPages['zh-cn/p_bit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/circle_notation.html'), 'utf8'),
    zhPages['zh-cn/circle_notation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/gate_combination.html'), 'utf8'),
    zhPages['zh-cn/gate_combination/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/amplitude_probability.html'), 'utf8'),
    zhPages['zh-cn/amplitude_probability/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/global_relative_phase.html'), 'utf8'),
    zhPages['zh-cn/global_relative_phase/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/basis_inner_product.html'), 'utf8'),
    zhPages['zh-cn/basis_inner_product/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/matrix_adjoint.html'), 'utf8'),
    zhPages['zh-cn/matrix_adjoint/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/unitary_observable.html'), 'utf8'),
    zhPages['zh-cn/unitary_observable/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/uncertainty_principle.html'), 'utf8'),
    zhPages['zh-cn/uncertainty_principle/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/quantum_key_distribution.html'), 'utf8'),
    zhPages['zh-cn/quantum_key_distribution/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/bb84_protocol.html'), 'utf8'),
    zhPages['zh-cn/bb84_protocol/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/bb84_circuit.html'), 'utf8'),
    zhPages['zh-cn/bb84_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multi_qubit_circle_notation.html'), 'utf8'),
    zhPages['zh-cn/multi_qubit_circle_notation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multi_qubit_superposition.html'), 'utf8'),
    zhPages['zh-cn/multi_qubit_superposition/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multi_qubit_operation.html'), 'utf8'),
    zhPages['zh-cn/multi_qubit_operation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/operator_pair.html'), 'utf8'),
    zhPages['zh-cn/operator_pair/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/random_byte_generator.html'), 'utf8'),
    zhPages['zh-cn/random_byte_generator/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multi_qubit_phase_gate.html'), 'utf8'),
    zhPages['zh-cn/multi_qubit_phase_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/partial_measurement.html'), 'utf8'),
    zhPages['zh-cn/partial_measurement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/swap_gate.html'), 'utf8'),
    zhPages['zh-cn/swap_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/cnot_gate.html'), 'utf8'),
    zhPages['zh-cn/cnot_gate/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/swap_from_cnots.html'), 'utf8'),
    zhPages['zh-cn/swap_from_cnots/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/cphase.html'), 'utf8'),
    zhPages['zh-cn/cphase/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/entanglement.html'), 'utf8'),
    zhPages['zh-cn/entanglement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/tensor_product_state.html'), 'utf8'),
    zhPages['zh-cn/tensor_product_state/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/tensor_product_gates.html'), 'utf8'),
    zhPages['zh-cn/tensor_product_gates/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/entangled_state.html'), 'utf8'),
    zhPages['zh-cn/entangled_state/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/disentangle.html'), 'utf8'),
    zhPages['zh-cn/disentangle/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/entanglement_operation.html'), 'utf8'),
    zhPages['zh-cn/entanglement_operation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/discriminating_bell_states.html'), 'utf8'),
    zhPages['zh-cn/discriminating_bell_states/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/superdense_coding_circuit.html'), 'utf8'),
    zhPages['zh-cn/superdense_coding_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/teleportation_circuit.html'), 'utf8'),
    zhPages['zh-cn/teleportation_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/cascading_teleportation.html'), 'utf8'),
    zhPages['zh-cn/cascading_teleportation/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/long_distance_entanglement.html'), 'utf8'),
    zhPages['zh-cn/long_distance_entanglement/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/bell_inequality_e91.html'), 'utf8'),
    zhPages['zh-cn/bell_inequality_e91/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/increment_circuit.html'), 'utf8'),
    zhPages['zh-cn/increment_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/decrement_circuit.html'), 'utf8'),
    zhPages['zh-cn/decrement_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/addition_circuit.html'), 'utf8'),
    zhPages['zh-cn/addition_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/subtraction_circuit.html'), 'utf8'),
    zhPages['zh-cn/subtraction_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multiplication_circuit.html'), 'utf8'),
    zhPages['zh-cn/multiplication_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/uncompute.html'), 'utf8'),
    zhPages['zh-cn/uncompute/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/quantum_logic.html'), 'utf8'),
    zhPages['zh-cn/quantum_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/superposition_quantum_logic.html'), 'utf8'),
    zhPages['zh-cn/superposition_quantum_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/phase_logic.html'), 'utf8'),
    zhPages['zh-cn/phase_logic/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/phase_logic_combination.html'), 'utf8'),
    zhPages['zh-cn/phase_logic_combination/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/sat.html'), 'utf8'),
    zhPages['zh-cn/sat/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/deutsch_algorithm.html'), 'utf8'),
    zhPages['zh-cn/deutsch_algorithm/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/deutsch_jozsa_algorithm.html'), 'utf8'),
    zhPages['zh-cn/deutsch_jozsa_algorithm/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/simons_algorithm.html'), 'utf8'),
    zhPages['zh-cn/simons_algorithm/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/grover_iam.html'), 'utf8'),
    enPages['en/grover_iam/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/grover_iteration.html'), 'utf8'),
    enPages['en/grover_iteration/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/multiple_marked_values.html'), 'utf8'),
    enPages['en/multiple_marked_values/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/grover_iam_indetail.html'), 'utf8'),
    enPages['en/grover_iam_indetail/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/grover_iam.html'), 'utf8'),
    zhPages['zh-cn/grover_iam/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/grover_iteration.html'), 'utf8'),
    zhPages['zh-cn/grover_iteration/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/multiple_marked_values.html'), 'utf8'),
    zhPages['zh-cn/multiple_marked_values/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/grover_iam_indetail.html'), 'utf8'),
    zhPages['zh-cn/grover_iam_indetail/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/readout_of_patterns.html'), 'utf8'),
    enPages['en/readout_of_patterns/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/inverse_qft.html'), 'utf8'),
    enPages['en/inverse_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/inside_the_qft.html'), 'utf8'),
    enPages['en/inside_the_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/qft_adder.html'), 'utf8'),
    enPages['en/qft_adder/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/eigenphases.html'), 'utf8'),
    enPages['en/eigenphases/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/quantum_phase_estimation_circuit.html'), 'utf8'),
    enPages['en/quantum_phase_estimation_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/phase_kickback.html'), 'utf8'),
    enPages['en/phase_kickback/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/qpe_output.html'), 'utf8'),
    enPages['en/qpe_output/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/shor_hsp.html'), 'utf8'),
    enPages['en/shor_hsp/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/shor_fx.html'), 'utf8'),
    enPages['en/shor_fx/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/shor_r.html'), 'utf8'),
    enPages['en/shor_r/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/shor_u.html'), 'utf8'),
    enPages['en/shor_u/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/shor_qft.html'), 'utf8'),
    enPages['en/shor_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/complexity_classes.html'), 'utf8'),
    enPages['en/complexity_classes/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/decoherence.html'), 'utf8'),
    enPages['en/decoherence/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/bit_flip_code.html'), 'utf8'),
    enPages['en/bit_flip_code/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/phase_flip_code.html'), 'utf8'),
    enPages['en/phase_flip_code/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/en/no_cloning_theorem_proof.html'), 'utf8'),
    enPages['en/no_cloning_theorem_proof/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/readout_of_patterns.html'), 'utf8'),
    zhPages['zh-cn/readout_of_patterns/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/inverse_qft.html'), 'utf8'),
    zhPages['zh-cn/inverse_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/inside_the_qft.html'), 'utf8'),
    zhPages['zh-cn/inside_the_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/qft_adder.html'), 'utf8'),
    zhPages['zh-cn/qft_adder/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/eigenphases.html'), 'utf8'),
    zhPages['zh-cn/eigenphases/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/quantum_phase_estimation_circuit.html'), 'utf8'),
    zhPages['zh-cn/quantum_phase_estimation_circuit/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/phase_kickback.html'), 'utf8'),
    zhPages['zh-cn/phase_kickback/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/qpe_output.html'), 'utf8'),
    zhPages['zh-cn/qpe_output/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/shor_hsp.html'), 'utf8'),
    zhPages['zh-cn/shor_hsp/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/shor_fx.html'), 'utf8'),
    zhPages['zh-cn/shor_fx/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/shor_r.html'), 'utf8'),
    zhPages['zh-cn/shor_r/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/shor_u.html'), 'utf8'),
    zhPages['zh-cn/shor_u/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/shor_qft.html'), 'utf8'),
    zhPages['zh-cn/shor_qft/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/complexity_classes.html'), 'utf8'),
    zhPages['zh-cn/complexity_classes/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/decoherence.html'), 'utf8'),
    zhPages['zh-cn/decoherence/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/bit_flip_code.html'), 'utf8'),
    zhPages['zh-cn/bit_flip_code/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/phase_flip_code.html'), 'utf8'),
    zhPages['zh-cn/phase_flip_code/index.html']
  )
  assert.equal(
    await readFile(join(root, 'old/zh-cn/no_cloning_theorem_proof.html'), 'utf8'),
    zhPages['zh-cn/no_cloning_theorem_proof/index.html']
  )
  for (const [file, bytes] of Object.entries(before))
    if (
      ![
        'index.html',
        'qpu.html',
        'what_qpu_do_faster.html',
        'quantum_circuit.html',
        'qni_intro.html',
        'p_bit.html',
        'superposition.html',
        'qubit.html',
        'phase.html',
        'circle_notation.html',
        'cpu_vs_qpu_operations.html',
        'x_gate.html',
        'h_gate.html',
        'quantum_interference.html',
        'phase_gate.html',
        'write_operation.html',
        'measurement_operation.html',
        'no_cloning_theorem.html',
        'gate_combination.html',
        'amplitude_probability.html',
        'global_relative_phase.html',
        'basis_inner_product.html',
        'matrix_adjoint.html',
        'unitary_observable.html',
        'uncertainty_principle.html',
        'quantum_key_distribution.html',
        'bb84_protocol.html',
        'bb84_circuit.html',
        'multi_qubit_circle_notation.html',
        'multi_qubit_superposition.html',
        'multi_qubit_operation.html',
        'operator_pair.html',
        'random_byte_generator.html',
        'multi_qubit_phase_gate.html',
        'partial_measurement.html',
        'swap_gate.html',
        'cnot_gate.html',
        'swap_from_cnots.html',
        'cphase.html',
        'entanglement.html',
        'tensor_product_state.html',
        'tensor_product_gates.html',
        'entangled_state.html',
        'teleportation_circuit.html',
        'entanglement_operation.html',
        'discriminating_bell_states.html',
        'superdense_coding_circuit.html',
        'teleportation_circuit.html',
        'cascading_teleportation.html',
        'long_distance_entanglement.html',
        'bell_inequality_e91.html',
        'increment_circuit.html',
        'decrement_circuit.html',
        'addition_circuit.html',
        'subtraction_circuit.html',
        'multiplication_circuit.html',
        'uncompute.html',
        'quantum_logic.html',
        'superposition_quantum_logic.html',
        'phase_logic.html',
        'phase_logic_combination.html',
        'sat.html',
        'deutsch_algorithm.html',
        'deutsch_jozsa_algorithm.html',
        'simons_algorithm.html',
        'disentangle.html',
        'entanglement_operation.html',
        'discriminating_bell_states.html',
        'superdense_coding_circuit.html',
        'teleportation_circuit.html',
        'cascading_teleportation.html',
        'long_distance_entanglement.html',
        'bell_inequality_e91.html',
        'increment_circuit.html',
        'decrement_circuit.html',
        'addition_circuit.html',
        'subtraction_circuit.html',
        'multiplication_circuit.html',
        'uncompute.html',
        'quantum_logic.html',
        'superposition_quantum_logic.html',
        'phase_logic.html',
        'phase_logic_combination.html',
        'sat.html',
        'deutsch_algorithm.html',
        'deutsch_jozsa_algorithm.html',
        'simons_algorithm.html',
        'grover_iam.html',
        'grover_iteration.html',
        'multiple_marked_values.html',
        'grover_iam_indetail.html',
        'readout_of_patterns.html',
        'inverse_qft.html',
        'inside_the_qft.html',
        'qft_adder.html',
        'eigenphases.html',
        'quantum_phase_estimation_circuit.html',
        'phase_kickback.html',
        'qpe_output.html',
        'shor_hsp.html',
        'shor_fx.html',
        'shor_r.html',
        'shor_u.html',
        'shor_qft.html',
        'no_cloning_theorem_proof.html',
        'images/introduction/qni_screenshot_grover.png',
      ].includes(file)
    )
      assert.equal(after[file], bytes)
  assert.equal(
    await readFile(join(root, 'old/images/introduction/qni_screenshot_grover.png'), 'utf8'),
    'images/introduction/qni_screenshot_grover.png'
  )
  assert.equal(
    await readFile(join(root, 'old/images/qpu_cpu_roles.svg'), 'utf8'),
    'images/qpu_cpu_roles.svg'
  )
  assert.equal(
    await readFile(join(root, 'old/images/qpu_gpu_vs_qpu.svg'), 'utf8'),
    'images/qpu_gpu_vs_qpu.svg'
  )
  for (const image of [...fasterImages, ...circuitImages, ...qniIntroImages, ...pBitImages])
    assert.equal(await readFile(join(root, 'old', image), 'utf8'), image)
  assert.deepEqual(
    Object.keys(after).sort(),
    [
      'index.html',
      'qpu.html',
      'what_qpu_do_faster.html',
      'quantum_circuit.html',
      'qni_intro.html',
      'p_bit.html',
      'superposition.html',
      'qubit.html',
      'phase.html',
      'circle_notation.html',
      'cpu_vs_qpu_operations.html',
      'x_gate.html',
      'h_gate.html',
      'quantum_interference.html',
      'phase_gate.html',
      'write_operation.html',
      'measurement_operation.html',
      'no_cloning_theorem.html',
      'gate_combination.html',
      'amplitude_probability.html',
      'global_relative_phase.html',
      'basis_inner_product.html',
      'matrix_adjoint.html',
      'unitary_observable.html',
      'uncertainty_principle.html',
      'quantum_key_distribution.html',
      'bb84_protocol.html',
      'bb84_circuit.html',
      'multi_qubit_circle_notation.html',
      'multi_qubit_superposition.html',
      'multi_qubit_operation.html',
      'operator_pair.html',
      'random_byte_generator.html',
      'multi_qubit_phase_gate.html',
      'partial_measurement.html',
      'swap_gate.html',
      'cnot_gate.html',
      'swap_from_cnots.html',
      'cphase.html',
      'entanglement.html',
      'tensor_product_state.html',
      'tensor_product_gates.html',
      'entangled_state.html',
      'disentangle.html',
      'entanglement_operation.html',
      'discriminating_bell_states.html',
      'superdense_coding_circuit.html',
      'teleportation_circuit.html',
      'cascading_teleportation.html',
      'long_distance_entanglement.html',
      'bell_inequality_e91.html',
      'increment_circuit.html',
      'decrement_circuit.html',
      'addition_circuit.html',
      'subtraction_circuit.html',
      'multiplication_circuit.html',
      'uncompute.html',
      'quantum_logic.html',
      'superposition_quantum_logic.html',
      'phase_logic.html',
      'phase_logic_combination.html',
      'sat.html',
      'deutsch_algorithm.html',
      'deutsch_jozsa_algorithm.html',
      'simons_algorithm.html',
      'grover_iam.html',
      'grover_iteration.html',
      'multiple_marked_values.html',
      'grover_iam_indetail.html',
      'readout_of_patterns.html',
      'inverse_qft.html',
      'inside_the_qft.html',
      'qft_adder.html',
      'eigenphases.html',
      'quantum_phase_estimation_circuit.html',
      'phase_kickback.html',
      'qpe_output.html',
      'shor_hsp.html',
      'shor_fx.html',
      'shor_r.html',
      'shor_u.html',
      'shor_qft.html',
      'complexity_classes.html',
      'decoherence.html',
      'bit_flip_code.html',
      'phase_flip_code.html',
      'no_cloning_theorem_proof.html',
      'en/index.html',
      'en/qpu.html',
      'en/what_qpu_do_faster.html',
      'en/quantum_circuit.html',
      'en/qni_intro.html',
      'en/p_bit.html',
      'en/superposition.html',
      'en/qubit.html',
      'en/phase.html',
      'en/circle_notation.html',
      'en/cpu_vs_qpu_operations.html',
      'en/x_gate.html',
      'en/h_gate.html',
      'en/quantum_interference.html',
      'en/phase_gate.html',
      'en/write_operation.html',
      'en/measurement_operation.html',
      'en/no_cloning_theorem.html',
      'en/gate_combination.html',
      'en/amplitude_probability.html',
      'en/global_relative_phase.html',
      'en/basis_inner_product.html',
      'en/matrix_adjoint.html',
      'en/unitary_observable.html',
      'en/uncertainty_principle.html',
      'en/quantum_key_distribution.html',
      'en/bb84_protocol.html',
      'en/bb84_circuit.html',
      'en/multi_qubit_circle_notation.html',
      'en/multi_qubit_superposition.html',
      'en/multi_qubit_operation.html',
      'en/operator_pair.html',
      'en/random_byte_generator.html',
      'en/multi_qubit_phase_gate.html',
      'en/partial_measurement.html',
      'en/swap_gate.html',
      'en/cnot_gate.html',
      'en/swap_from_cnots.html',
      'en/cphase.html',
      'en/entanglement.html',
      'en/tensor_product_state.html',
      'en/tensor_product_gates.html',
      'en/entangled_state.html',
      'en/disentangle.html',
      'en/entanglement_operation.html',
      'en/discriminating_bell_states.html',
      'en/superdense_coding_circuit.html',
      'en/teleportation_circuit.html',
      'en/cascading_teleportation.html',
      'en/long_distance_entanglement.html',
      'en/bell_inequality_e91.html',
      'en/increment_circuit.html',
      'en/decrement_circuit.html',
      'en/addition_circuit.html',
      'en/subtraction_circuit.html',
      'en/multiplication_circuit.html',
      'en/uncompute.html',
      'en/quantum_logic.html',
      'en/superposition_quantum_logic.html',
      'en/phase_logic.html',
      'en/phase_logic_combination.html',
      'en/sat.html',
      'en/deutsch_algorithm.html',
      'en/deutsch_jozsa_algorithm.html',
      'en/simons_algorithm.html',
      'en/grover_iam.html',
      'en/grover_iteration.html',
      'en/multiple_marked_values.html',
      'en/grover_iam_indetail.html',
      'en/readout_of_patterns.html',
      'en/inverse_qft.html',
      'en/inside_the_qft.html',
      'en/qft_adder.html',
      'en/eigenphases.html',
      'en/quantum_phase_estimation_circuit.html',
      'en/phase_kickback.html',
      'en/qpe_output.html',
      'en/shor_hsp.html',
      'en/shor_fx.html',
      'en/shor_r.html',
      'en/shor_u.html',
      'en/shor_qft.html',
      'en/complexity_classes.html',
      'en/decoherence.html',
      'en/bit_flip_code.html',
      'en/phase_flip_code.html',
      'en/no_cloning_theorem_proof.html',
      'zh-cn/index.html',
      'zh-cn/qpu.html',
      'zh-cn/what_qpu_do_faster.html',
      'zh-cn/quantum_circuit.html',
      'zh-cn/qni_intro.html',
      'zh-cn/p_bit.html',
      'zh-cn/superposition.html',
      'zh-cn/qubit.html',
      'zh-cn/phase.html',
      'zh-cn/circle_notation.html',
      'zh-cn/cpu_vs_qpu_operations.html',
      'zh-cn/x_gate.html',
      'zh-cn/h_gate.html',
      'zh-cn/quantum_interference.html',
      'zh-cn/phase_gate.html',
      'zh-cn/write_operation.html',
      'zh-cn/measurement_operation.html',
      'zh-cn/no_cloning_theorem.html',
      'zh-cn/gate_combination.html',
      'zh-cn/amplitude_probability.html',
      'zh-cn/global_relative_phase.html',
      'zh-cn/basis_inner_product.html',
      'zh-cn/matrix_adjoint.html',
      'zh-cn/unitary_observable.html',
      'zh-cn/uncertainty_principle.html',
      'zh-cn/quantum_key_distribution.html',
      'zh-cn/bb84_protocol.html',
      'zh-cn/bb84_circuit.html',
      'zh-cn/multi_qubit_circle_notation.html',
      'zh-cn/multi_qubit_superposition.html',
      'zh-cn/multi_qubit_operation.html',
      'zh-cn/operator_pair.html',
      'zh-cn/random_byte_generator.html',
      'zh-cn/multi_qubit_phase_gate.html',
      'zh-cn/partial_measurement.html',
      'zh-cn/swap_gate.html',
      'zh-cn/cnot_gate.html',
      'zh-cn/swap_from_cnots.html',
      'zh-cn/cphase.html',
      'zh-cn/entanglement.html',
      'zh-cn/tensor_product_state.html',
      'zh-cn/tensor_product_gates.html',
      'zh-cn/entangled_state.html',
      'zh-cn/disentangle.html',
      'zh-cn/entanglement_operation.html',
      'zh-cn/discriminating_bell_states.html',
      'zh-cn/superdense_coding_circuit.html',
      'zh-cn/teleportation_circuit.html',
      'zh-cn/cascading_teleportation.html',
      'zh-cn/long_distance_entanglement.html',
      'zh-cn/bell_inequality_e91.html',
      'zh-cn/increment_circuit.html',
      'zh-cn/decrement_circuit.html',
      'zh-cn/addition_circuit.html',
      'zh-cn/subtraction_circuit.html',
      'zh-cn/multiplication_circuit.html',
      'zh-cn/uncompute.html',
      'zh-cn/quantum_logic.html',
      'zh-cn/superposition_quantum_logic.html',
      'zh-cn/phase_logic.html',
      'zh-cn/phase_logic_combination.html',
      'zh-cn/sat.html',
      'zh-cn/deutsch_algorithm.html',
      'zh-cn/deutsch_jozsa_algorithm.html',
      'zh-cn/simons_algorithm.html',
      'zh-cn/grover_iam.html',
      'zh-cn/grover_iteration.html',
      'zh-cn/multiple_marked_values.html',
      'zh-cn/grover_iam_indetail.html',
      'zh-cn/readout_of_patterns.html',
      'zh-cn/inverse_qft.html',
      'zh-cn/inside_the_qft.html',
      'zh-cn/qft_adder.html',
      'zh-cn/eigenphases.html',
      'zh-cn/quantum_phase_estimation_circuit.html',
      'zh-cn/phase_kickback.html',
      'zh-cn/qpe_output.html',
      'zh-cn/shor_hsp.html',
      'zh-cn/shor_fx.html',
      'zh-cn/shor_r.html',
      'zh-cn/shor_u.html',
      'zh-cn/shor_qft.html',
      'zh-cn/complexity_classes.html',
      'zh-cn/decoherence.html',
      'zh-cn/bit_flip_code.html',
      'zh-cn/phase_flip_code.html',
      'zh-cn/no_cloning_theorem_proof.html',
      'unsynced_page.html',
      ...assets,
    ].sort()
  )
})

for (const asset of sharedAssets) {
  test(`different ${asset} refuses the whole overlay before modifying old output`, async (t) => {
    const root = await fixture(t)
    await mkdir(join(root, 'old', asset, '..'), { recursive: true })
    await writeFile(join(root, 'old', asset), 'legacy asset')
    const before = await snapshot(join(root, 'old'))
    const result = compose(root)
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes(`Asset collision: ${asset} differs`), result.stderr)
    assert.deepEqual(await snapshot(join(root, 'old')), before)
  })
}

test('Grover screenshot is added when absent from the legacy site', async (t) => {
  const root = await fixture(t)
  const screenshot = join(root, 'old/images/introduction/qni_screenshot_grover.png')
  await rm(screenshot)
  const result = compose(root)
  assert.equal(result.status, 0, result.stderr)
  assert.equal(await readFile(screenshot, 'utf8'), 'images/introduction/qni_screenshot_grover.png')
})

test('nested migration output is refused even when its directory name starts with dots', async (t) => {
  const root = await fixture(t)
  const nested = join(root, 'old/..migration')
  await cp(join(root, 'new'), nested, { recursive: true })
  const before = await snapshot(join(root, 'old'))
  const result = spawnSync(process.execPath, [command, join(root, 'old'), nested], {
    encoding: 'utf8',
  })
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /separate directories/)
  assert.deepEqual(await snapshot(join(root, 'old')), before)
})

test('missing required assets leave the legacy output unchanged', async (t) => {
  const root = await fixture(t)
  await rm(join(root, 'new/qni-webgpu'), { recursive: true })
  const before = await snapshot(join(root, 'old'))
  assert.notEqual(compose(root).status, 0)
  assert.deepEqual(await snapshot(join(root, 'old')), before)
})

test('a legacy asset directory symlink cannot redirect writes outside the old site', async (t) => {
  const root = await fixture(t)
  await mkdir(join(root, 'outside'))
  await symlink(join(root, 'outside'), join(root, 'old/_astro'))
  const result = compose(root)
  assert.notEqual(result.status, 0)
  assert.match(result.stderr, /Asset collision/)
  assert.deepEqual(await readdir(join(root, 'outside')), [])
  assert.equal(await readFile(join(root, 'old/index.html'), 'utf8'), 'old introduction')
})

test('equal assets are reused and composing twice is safe', async (t) => {
  const root = await fixture(t)
  await mkdir(join(root, 'old/images'), { recursive: true })
  await writeFile(join(root, 'old/images/factoring_time.svg'), 'images/factoring_time.svg')
  assert.equal(compose(root).status, 0)
  const first = await snapshot(join(root, 'old'))
  assert.equal(compose(root).status, 0)
  assert.deepEqual(await snapshot(join(root, 'old')), first)
})

for (const kind of ['symlink', 'directory']) {
  test(`screenshot overwrite refuses a destination ${kind} before modifying output`, async (t) => {
    const root = await fixture(t)
    const screenshot = join(root, 'old/images/introduction/qni_screenshot_grover.png')
    await rm(screenshot)
    await writeFile(join(root, 'outside.png'), 'outside image')
    if (kind === 'symlink') await symlink(join(root, 'outside.png'), screenshot)
    else await mkdir(screenshot)
    const before = await snapshot(join(root, 'old'))
    const result = compose(root)
    assert.notEqual(result.status, 0)
    assert.match(
      result.stderr,
      /Asset collision: images\/introduction\/qni_screenshot_grover.png is not a regular file/
    )
    assert.deepEqual(await snapshot(join(root, 'old')), before)
    assert.equal(await readFile(join(root, 'outside.png'), 'utf8'), 'outside image')
  })
}

for (const image of imageAssets) {
  test(`referenced ${image} may overwrite differing legacy bytes`, async (t) => {
    const root = await fixture(t)
    await mkdir(join(root, 'old', image, '..'), { recursive: true })
    await writeFile(join(root, 'old', image), 'previous image')
    assert.equal(compose(root).status, 0)
    assert.equal(await readFile(join(root, 'old', image), 'utf8'), image)
    assert.equal(await readFile(join(root, 'old/unsynced_page.html'), 'utf8'), 'real legacy page')
  })
}

for (const asset of [
  'index.html',
  'qpu',
  'qpu/index.html',
  'what_qpu_do_faster',
  'what_qpu_do_faster/index.html',
  'quantum_circuit',
  'quantum_circuit/index.html',
  'qni_intro',
  'qni_intro/index.html',
  'p_bit',
  'p_bit/index.html',
  'superposition',
  'superposition/index.html',
  'qubit',
  'qubit/index.html',
  'phase',
  'phase/index.html',
  'circle_notation',
  'circle_notation/index.html',
  'cpu_vs_qpu_operations',
  'cpu_vs_qpu_operations/index.html',
  'x_gate',
  'x_gate/index.html',
  'h_gate',
  'h_gate/index.html',
  'quantum_interference',
  'quantum_interference/index.html',
  'phase_gate',
  'phase_gate/index.html',
  'write_operation',
  'write_operation/index.html',
  'measurement_operation',
  'measurement_operation/index.html',
  'no_cloning_theorem',
  'no_cloning_theorem/index.html',
  'gate_combination',
  'gate_combination/index.html',
  'amplitude_probability',
  'amplitude_probability/index.html',
  'global_relative_phase',
  'global_relative_phase/index.html',
  'basis_inner_product',
  'basis_inner_product/index.html',
  'matrix_adjoint',
  'matrix_adjoint/index.html',
  'unitary_observable',
  'unitary_observable/index.html',
  'uncertainty_principle',
  'uncertainty_principle/index.html',
  'quantum_key_distribution',
  'quantum_key_distribution/index.html',
  'bb84_protocol',
  'bb84_protocol/index.html',
  'bb84_circuit',
  'bb84_circuit/index.html',
  'multi_qubit_circle_notation',
  'multi_qubit_circle_notation/index.html',
  'multi_qubit_superposition',
  'multi_qubit_superposition/index.html',
  'multi_qubit_operation',
  'multi_qubit_operation/index.html',
  'operator_pair',
  'operator_pair/index.html',
  'random_byte_generator',
  'random_byte_generator/index.html',
  'multi_qubit_phase_gate',
  'multi_qubit_phase_gate/index.html',
  'partial_measurement',
  'partial_measurement/index.html',
  'swap_gate',
  'swap_gate/index.html',
  'cnot_gate',
  'cnot_gate/index.html',
  'swap_from_cnots',
  'swap_from_cnots/index.html',
  'cphase',
  'cphase/index.html',
  'entanglement',
  'entanglement/index.html',
  'tensor_product_state',
  'tensor_product_state/index.html',
  'tensor_product_gates',
  'tensor_product_gates/index.html',
  'entangled_state',
  'entangled_state/index.html',
  'disentangle',
  'disentangle/index.html',
  'entanglement_operation',
  'entanglement_operation/index.html',
  'discriminating_bell_states',
  'discriminating_bell_states/index.html',
  'superdense_coding_circuit',
  'superdense_coding_circuit/index.html',
  'teleportation_circuit',
  'teleportation_circuit/index.html',
  'cascading_teleportation',
  'cascading_teleportation/index.html',
  'long_distance_entanglement',
  'long_distance_entanglement/index.html',
  'bell_inequality_e91',
  'bell_inequality_e91/index.html',
  'increment_circuit',
  'increment_circuit/index.html',
  'decrement_circuit',
  'decrement_circuit/index.html',
  'addition_circuit',
  'addition_circuit/index.html',
  'subtraction_circuit',
  'subtraction_circuit/index.html',
  'multiplication_circuit',
  'multiplication_circuit/index.html',
  'uncompute',
  'uncompute/index.html',
  'quantum_logic',
  'quantum_logic/index.html',
  'superposition_quantum_logic',
  'superposition_quantum_logic/index.html',
  'phase_logic',
  'phase_logic/index.html',
  'phase_logic_combination',
  'phase_logic_combination/index.html',
  'sat',
  'sat/index.html',
  'deutsch_algorithm',
  'deutsch_algorithm/index.html',
  'deutsch_jozsa_algorithm',
  'deutsch_jozsa_algorithm/index.html',
  'simons_algorithm',
  'simons_algorithm/index.html',
  'grover_iam',
  'grover_iam/index.html',
  'grover_iteration',
  'grover_iteration/index.html',
  'multiple_marked_values',
  'multiple_marked_values/index.html',
  'grover_iam_indetail',
  'grover_iam_indetail/index.html',
  'readout_of_patterns',
  'readout_of_patterns/index.html',
  'inverse_qft',
  'inverse_qft/index.html',
  'inside_the_qft',
  'inside_the_qft/index.html',
  'qft_adder',
  'qft_adder/index.html',
  'eigenphases',
  'eigenphases/index.html',
  'quantum_phase_estimation_circuit',
  'quantum_phase_estimation_circuit/index.html',
  'phase_kickback',
  'phase_kickback/index.html',
  'qpe_output',
  'qpe_output/index.html',
  'shor_hsp',
  'shor_hsp/index.html',
  'shor_fx',
  'shor_fx/index.html',
  'shor_r',
  'shor_r/index.html',
  'shor_u',
  'shor_u/index.html',
  'shor_qft',
  'shor_qft/index.html',
  'complexity_classes',
  'complexity_classes/index.html',
  'decoherence',
  'decoherence/index.html',
  'bit_flip_code',
  'bit_flip_code/index.html',
  'phase_flip_code',
  'phase_flip_code/index.html',
  'no_cloning_theorem_proof',
  'no_cloning_theorem_proof/index.html',
  'en/p_bit/index.html',
  'zh-cn/p_bit/index.html',
  '_astro/index.js',
  'images/search_linear.svg',
  'images',
]) {
  test(`migration symlink ${asset} is refused before writes`, async (t) => {
    const root = await fixture(t)
    await rm(join(root, 'new', asset), { recursive: true, force: true })
    await symlink(join(root, 'old'), join(root, 'new', asset))
    const before = await snapshot(join(root, 'old'))
    assert.notEqual(compose(root).status, 0)
    assert.deepEqual(await snapshot(join(root, 'old')), before)
  })
}

test('images mentioned only by unsynced pages are not copied; unreferenced old images remain', async (t) => {
  const root = await fixture(t)
  await writeFile(join(root, 'new/unsynced_page/index.html'), '<img src="images/unused.png">')
  await writeFile(join(root, 'old/images/unused.png'), 'keep legacy image')
  assert.equal(compose(root).status, 0)
  assert.equal(await readFile(join(root, 'old/images/unused.png'), 'utf8'), 'keep legacy image')
})

test('image traversal is refused before writes', async (t) => {
  const root = await fixture(t)
  await writeFile(join(root, 'new/index.html'), '<img src="images/../qpu.html">')
  const before = await snapshot(join(root, 'old'))
  assert.notEqual(compose(root).status, 0)
  assert.deepEqual(await snapshot(join(root, 'old')), before)
})

test('a newly named image is discovered from HTML without an asset allowlist change', async (t) => {
  const root = await fixture(t)
  const image = 'images/new-diagram.svg'
  await writeFile(join(root, 'new', image), 'new diagram')
  await writeFile(join(root, 'old', image), 'old diagram')
  await writeFile(join(root, 'new/index.html'), `${introduction}<img src="./${image}#figure">`)
  assert.equal(compose(root).status, 0)
  assert.equal(await readFile(join(root, 'old', image), 'utf8'), 'new diagram')
})
