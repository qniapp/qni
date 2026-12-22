import { lstat, readdir, readFile, mkdir, copyFile } from 'node:fs/promises'
import { resolve, join, dirname, relative, sep } from 'node:path'

// Map each synced page from its Astro migration output path to its legacy site path.
// Other legacy routes are never selected.
const syncedPages = [
  { source: 'index.html', destination: 'index.html' },
  { source: 'qpu/index.html', destination: 'qpu.html' },
  { source: 'what_qpu_do_faster/index.html', destination: 'what_qpu_do_faster.html' },
  { source: 'quantum_circuit/index.html', destination: 'quantum_circuit.html' },
  { source: 'qni_intro/index.html', destination: 'qni_intro.html' },
  { source: 'p_bit/index.html', destination: 'p_bit.html' },
  { source: 'superposition/index.html', destination: 'superposition.html' },
  { source: 'qubit/index.html', destination: 'qubit.html' },
  { source: 'phase/index.html', destination: 'phase.html' },
  { source: 'circle_notation/index.html', destination: 'circle_notation.html' },
  { source: 'cpu_vs_qpu_operations/index.html', destination: 'cpu_vs_qpu_operations.html' },
  { source: 'x_gate/index.html', destination: 'x_gate.html' },
  { source: 'h_gate/index.html', destination: 'h_gate.html' },
  { source: 'quantum_interference/index.html', destination: 'quantum_interference.html' },
  { source: 'phase_gate/index.html', destination: 'phase_gate.html' },
  { source: 'write_operation/index.html', destination: 'write_operation.html' },
  { source: 'measurement_operation/index.html', destination: 'measurement_operation.html' },
  { source: 'no_cloning_theorem/index.html', destination: 'no_cloning_theorem.html' },
  { source: 'gate_combination/index.html', destination: 'gate_combination.html' },
  { source: 'amplitude_probability/index.html', destination: 'amplitude_probability.html' },
  { source: 'global_relative_phase/index.html', destination: 'global_relative_phase.html' },
  { source: 'basis_inner_product/index.html', destination: 'basis_inner_product.html' },
  { source: 'matrix_adjoint/index.html', destination: 'matrix_adjoint.html' },
  { source: 'unitary_observable/index.html', destination: 'unitary_observable.html' },
  { source: 'uncertainty_principle/index.html', destination: 'uncertainty_principle.html' },
  {
    source: 'quantum_key_distribution/index.html',
    destination: 'quantum_key_distribution.html',
  },
  { source: 'bb84_protocol/index.html', destination: 'bb84_protocol.html' },
  { source: 'bb84_circuit/index.html', destination: 'bb84_circuit.html' },
  {
    source: 'multi_qubit_circle_notation/index.html',
    destination: 'multi_qubit_circle_notation.html',
  },
  {
    source: 'multi_qubit_superposition/index.html',
    destination: 'multi_qubit_superposition.html',
  },
  { source: 'multi_qubit_operation/index.html', destination: 'multi_qubit_operation.html' },
  { source: 'operator_pair/index.html', destination: 'operator_pair.html' },
  { source: 'random_byte_generator/index.html', destination: 'random_byte_generator.html' },
  { source: 'multi_qubit_phase_gate/index.html', destination: 'multi_qubit_phase_gate.html' },
  { source: 'partial_measurement/index.html', destination: 'partial_measurement.html' },
  { source: 'swap_gate/index.html', destination: 'swap_gate.html' },
  { source: 'cnot_gate/index.html', destination: 'cnot_gate.html' },
  { source: 'swap_from_cnots/index.html', destination: 'swap_from_cnots.html' },
  { source: 'cphase/index.html', destination: 'cphase.html' },
  { source: 'entanglement/index.html', destination: 'entanglement.html' },
  { source: 'tensor_product_state/index.html', destination: 'tensor_product_state.html' },
  { source: 'tensor_product_gates/index.html', destination: 'tensor_product_gates.html' },
  { source: 'entangled_state/index.html', destination: 'entangled_state.html' },
  { source: 'disentangle/index.html', destination: 'disentangle.html' },
  { source: 'entanglement_operation/index.html', destination: 'entanglement_operation.html' },
  {
    source: 'discriminating_bell_states/index.html',
    destination: 'discriminating_bell_states.html',
  },
  {
    source: 'superdense_coding_circuit/index.html',
    destination: 'superdense_coding_circuit.html',
  },
  { source: 'teleportation_circuit/index.html', destination: 'teleportation_circuit.html' },
  {
    source: 'cascading_teleportation/index.html',
    destination: 'cascading_teleportation.html',
  },
  {
    source: 'long_distance_entanglement/index.html',
    destination: 'long_distance_entanglement.html',
  },
  { source: 'bell_inequality_e91/index.html', destination: 'bell_inequality_e91.html' },
  { source: 'increment_circuit/index.html', destination: 'increment_circuit.html' },
  { source: 'decrement_circuit/index.html', destination: 'decrement_circuit.html' },
  { source: 'addition_circuit/index.html', destination: 'addition_circuit.html' },
  { source: 'subtraction_circuit/index.html', destination: 'subtraction_circuit.html' },
  { source: 'multiplication_circuit/index.html', destination: 'multiplication_circuit.html' },
  { source: 'uncompute/index.html', destination: 'uncompute.html' },
  { source: 'quantum_logic/index.html', destination: 'quantum_logic.html' },
  {
    source: 'superposition_quantum_logic/index.html',
    destination: 'superposition_quantum_logic.html',
  },
  { source: 'phase_logic/index.html', destination: 'phase_logic.html' },
  { source: 'phase_logic_combination/index.html', destination: 'phase_logic_combination.html' },
  { source: 'sat/index.html', destination: 'sat.html' },
  { source: 'deutsch_algorithm/index.html', destination: 'deutsch_algorithm.html' },
  { source: 'deutsch_jozsa_algorithm/index.html', destination: 'deutsch_jozsa_algorithm.html' },
  { source: 'simons_algorithm/index.html', destination: 'simons_algorithm.html' },
  { source: 'grover_iam/index.html', destination: 'grover_iam.html' },
  { source: 'grover_iteration/index.html', destination: 'grover_iteration.html' },
  { source: 'multiple_marked_values/index.html', destination: 'multiple_marked_values.html' },
  { source: 'grover_iam_indetail/index.html', destination: 'grover_iam_indetail.html' },
  { source: 'readout_of_patterns/index.html', destination: 'readout_of_patterns.html' },
  { source: 'inverse_qft/index.html', destination: 'inverse_qft.html' },
  { source: 'inside_the_qft/index.html', destination: 'inside_the_qft.html' },
  { source: 'qft_adder/index.html', destination: 'qft_adder.html' },
  { source: 'eigenphases/index.html', destination: 'eigenphases.html' },
  {
    source: 'quantum_phase_estimation_circuit/index.html',
    destination: 'quantum_phase_estimation_circuit.html',
  },
  { source: 'phase_kickback/index.html', destination: 'phase_kickback.html' },
  { source: 'qpe_output/index.html', destination: 'qpe_output.html' },
  { source: 'shor_hsp/index.html', destination: 'shor_hsp.html' },
  { source: 'shor_fx/index.html', destination: 'shor_fx.html' },
  { source: 'shor_r/index.html', destination: 'shor_r.html' },
  { source: 'shor_u/index.html', destination: 'shor_u.html' },
  { source: 'shor_qft/index.html', destination: 'shor_qft.html' },
  { source: 'complexity_classes/index.html', destination: 'complexity_classes.html' },
  { source: 'decoherence/index.html', destination: 'decoherence.html' },
  { source: 'bit_flip_code/index.html', destination: 'bit_flip_code.html' },
  { source: 'phase_flip_code/index.html', destination: 'phase_flip_code.html' },
  { source: 'no_cloning_theorem_proof/index.html', destination: 'no_cloning_theorem_proof.html' },
  { source: 'en/index.html', destination: 'en/index.html' },
  { source: 'en/qpu/index.html', destination: 'en/qpu.html' },
  { source: 'en/what_qpu_do_faster/index.html', destination: 'en/what_qpu_do_faster.html' },
  { source: 'en/quantum_circuit/index.html', destination: 'en/quantum_circuit.html' },
  { source: 'en/qni_intro/index.html', destination: 'en/qni_intro.html' },
  { source: 'en/p_bit/index.html', destination: 'en/p_bit.html' },
  { source: 'en/superposition/index.html', destination: 'en/superposition.html' },
  { source: 'en/qubit/index.html', destination: 'en/qubit.html' },
  { source: 'en/phase/index.html', destination: 'en/phase.html' },
  { source: 'en/circle_notation/index.html', destination: 'en/circle_notation.html' },
  { source: 'en/cpu_vs_qpu_operations/index.html', destination: 'en/cpu_vs_qpu_operations.html' },
  { source: 'en/x_gate/index.html', destination: 'en/x_gate.html' },
  { source: 'en/h_gate/index.html', destination: 'en/h_gate.html' },
  { source: 'en/quantum_interference/index.html', destination: 'en/quantum_interference.html' },
  { source: 'en/phase_gate/index.html', destination: 'en/phase_gate.html' },
  { source: 'en/write_operation/index.html', destination: 'en/write_operation.html' },
  { source: 'en/measurement_operation/index.html', destination: 'en/measurement_operation.html' },
  { source: 'en/no_cloning_theorem/index.html', destination: 'en/no_cloning_theorem.html' },
  { source: 'en/gate_combination/index.html', destination: 'en/gate_combination.html' },
  { source: 'en/amplitude_probability/index.html', destination: 'en/amplitude_probability.html' },
  { source: 'en/global_relative_phase/index.html', destination: 'en/global_relative_phase.html' },
  { source: 'en/basis_inner_product/index.html', destination: 'en/basis_inner_product.html' },
  { source: 'en/matrix_adjoint/index.html', destination: 'en/matrix_adjoint.html' },
  { source: 'en/unitary_observable/index.html', destination: 'en/unitary_observable.html' },
  { source: 'en/uncertainty_principle/index.html', destination: 'en/uncertainty_principle.html' },
  {
    source: 'en/quantum_key_distribution/index.html',
    destination: 'en/quantum_key_distribution.html',
  },
  { source: 'en/bb84_protocol/index.html', destination: 'en/bb84_protocol.html' },
  { source: 'en/bb84_circuit/index.html', destination: 'en/bb84_circuit.html' },
  {
    source: 'en/multi_qubit_circle_notation/index.html',
    destination: 'en/multi_qubit_circle_notation.html',
  },
  {
    source: 'en/multi_qubit_superposition/index.html',
    destination: 'en/multi_qubit_superposition.html',
  },
  { source: 'en/multi_qubit_operation/index.html', destination: 'en/multi_qubit_operation.html' },
  { source: 'en/operator_pair/index.html', destination: 'en/operator_pair.html' },
  { source: 'en/random_byte_generator/index.html', destination: 'en/random_byte_generator.html' },
  { source: 'en/multi_qubit_phase_gate/index.html', destination: 'en/multi_qubit_phase_gate.html' },
  { source: 'en/partial_measurement/index.html', destination: 'en/partial_measurement.html' },
  { source: 'en/swap_gate/index.html', destination: 'en/swap_gate.html' },
  { source: 'en/cnot_gate/index.html', destination: 'en/cnot_gate.html' },
  { source: 'en/swap_from_cnots/index.html', destination: 'en/swap_from_cnots.html' },
  { source: 'en/cphase/index.html', destination: 'en/cphase.html' },
  { source: 'en/entanglement/index.html', destination: 'en/entanglement.html' },
  { source: 'en/tensor_product_state/index.html', destination: 'en/tensor_product_state.html' },
  { source: 'en/tensor_product_gates/index.html', destination: 'en/tensor_product_gates.html' },
  { source: 'en/entangled_state/index.html', destination: 'en/entangled_state.html' },
  { source: 'en/disentangle/index.html', destination: 'en/disentangle.html' },
  {
    source: 'en/entanglement_operation/index.html',
    destination: 'en/entanglement_operation.html',
  },
  {
    source: 'en/discriminating_bell_states/index.html',
    destination: 'en/discriminating_bell_states.html',
  },
  {
    source: 'en/superdense_coding_circuit/index.html',
    destination: 'en/superdense_coding_circuit.html',
  },
  {
    source: 'en/teleportation_circuit/index.html',
    destination: 'en/teleportation_circuit.html',
  },
  {
    source: 'en/cascading_teleportation/index.html',
    destination: 'en/cascading_teleportation.html',
  },
  {
    source: 'en/long_distance_entanglement/index.html',
    destination: 'en/long_distance_entanglement.html',
  },
  { source: 'en/bell_inequality_e91/index.html', destination: 'en/bell_inequality_e91.html' },
  { source: 'en/increment_circuit/index.html', destination: 'en/increment_circuit.html' },
  { source: 'en/decrement_circuit/index.html', destination: 'en/decrement_circuit.html' },
  { source: 'en/addition_circuit/index.html', destination: 'en/addition_circuit.html' },
  { source: 'en/subtraction_circuit/index.html', destination: 'en/subtraction_circuit.html' },
  {
    source: 'en/multiplication_circuit/index.html',
    destination: 'en/multiplication_circuit.html',
  },
  { source: 'en/uncompute/index.html', destination: 'en/uncompute.html' },
  { source: 'en/quantum_logic/index.html', destination: 'en/quantum_logic.html' },
  {
    source: 'en/superposition_quantum_logic/index.html',
    destination: 'en/superposition_quantum_logic.html',
  },
  { source: 'en/phase_logic/index.html', destination: 'en/phase_logic.html' },
  {
    source: 'en/phase_logic_combination/index.html',
    destination: 'en/phase_logic_combination.html',
  },
  { source: 'en/sat/index.html', destination: 'en/sat.html' },
  { source: 'en/deutsch_algorithm/index.html', destination: 'en/deutsch_algorithm.html' },
  {
    source: 'en/deutsch_jozsa_algorithm/index.html',
    destination: 'en/deutsch_jozsa_algorithm.html',
  },
  { source: 'en/simons_algorithm/index.html', destination: 'en/simons_algorithm.html' },
  { source: 'en/grover_iam/index.html', destination: 'en/grover_iam.html' },
  { source: 'en/grover_iteration/index.html', destination: 'en/grover_iteration.html' },
  { source: 'en/multiple_marked_values/index.html', destination: 'en/multiple_marked_values.html' },
  { source: 'en/grover_iam_indetail/index.html', destination: 'en/grover_iam_indetail.html' },
  { source: 'en/readout_of_patterns/index.html', destination: 'en/readout_of_patterns.html' },
  { source: 'en/inverse_qft/index.html', destination: 'en/inverse_qft.html' },
  { source: 'en/inside_the_qft/index.html', destination: 'en/inside_the_qft.html' },
  { source: 'en/qft_adder/index.html', destination: 'en/qft_adder.html' },
  { source: 'en/eigenphases/index.html', destination: 'en/eigenphases.html' },
  {
    source: 'en/quantum_phase_estimation_circuit/index.html',
    destination: 'en/quantum_phase_estimation_circuit.html',
  },
  { source: 'en/phase_kickback/index.html', destination: 'en/phase_kickback.html' },
  { source: 'en/qpe_output/index.html', destination: 'en/qpe_output.html' },
  { source: 'en/shor_hsp/index.html', destination: 'en/shor_hsp.html' },
  { source: 'en/shor_fx/index.html', destination: 'en/shor_fx.html' },
  { source: 'en/shor_r/index.html', destination: 'en/shor_r.html' },
  { source: 'en/shor_u/index.html', destination: 'en/shor_u.html' },
  { source: 'en/shor_qft/index.html', destination: 'en/shor_qft.html' },
  { source: 'en/complexity_classes/index.html', destination: 'en/complexity_classes.html' },
  { source: 'en/decoherence/index.html', destination: 'en/decoherence.html' },
  { source: 'en/bit_flip_code/index.html', destination: 'en/bit_flip_code.html' },
  { source: 'en/phase_flip_code/index.html', destination: 'en/phase_flip_code.html' },
  {
    source: 'en/no_cloning_theorem_proof/index.html',
    destination: 'en/no_cloning_theorem_proof.html',
  },
  { source: 'zh-cn/index.html', destination: 'zh-cn/index.html' },
  { source: 'zh-cn/qpu/index.html', destination: 'zh-cn/qpu.html' },
  { source: 'zh-cn/what_qpu_do_faster/index.html', destination: 'zh-cn/what_qpu_do_faster.html' },
  { source: 'zh-cn/quantum_circuit/index.html', destination: 'zh-cn/quantum_circuit.html' },
  { source: 'zh-cn/qni_intro/index.html', destination: 'zh-cn/qni_intro.html' },
  { source: 'zh-cn/p_bit/index.html', destination: 'zh-cn/p_bit.html' },
  { source: 'zh-cn/superposition/index.html', destination: 'zh-cn/superposition.html' },
  { source: 'zh-cn/qubit/index.html', destination: 'zh-cn/qubit.html' },
  { source: 'zh-cn/phase/index.html', destination: 'zh-cn/phase.html' },
  { source: 'zh-cn/circle_notation/index.html', destination: 'zh-cn/circle_notation.html' },
  {
    source: 'zh-cn/cpu_vs_qpu_operations/index.html',
    destination: 'zh-cn/cpu_vs_qpu_operations.html',
  },
  { source: 'zh-cn/x_gate/index.html', destination: 'zh-cn/x_gate.html' },
  { source: 'zh-cn/h_gate/index.html', destination: 'zh-cn/h_gate.html' },
  {
    source: 'zh-cn/quantum_interference/index.html',
    destination: 'zh-cn/quantum_interference.html',
  },
  { source: 'zh-cn/phase_gate/index.html', destination: 'zh-cn/phase_gate.html' },
  { source: 'zh-cn/write_operation/index.html', destination: 'zh-cn/write_operation.html' },
  {
    source: 'zh-cn/measurement_operation/index.html',
    destination: 'zh-cn/measurement_operation.html',
  },
  { source: 'zh-cn/no_cloning_theorem/index.html', destination: 'zh-cn/no_cloning_theorem.html' },
  { source: 'zh-cn/gate_combination/index.html', destination: 'zh-cn/gate_combination.html' },
  {
    source: 'zh-cn/amplitude_probability/index.html',
    destination: 'zh-cn/amplitude_probability.html',
  },
  {
    source: 'zh-cn/global_relative_phase/index.html',
    destination: 'zh-cn/global_relative_phase.html',
  },
  {
    source: 'zh-cn/basis_inner_product/index.html',
    destination: 'zh-cn/basis_inner_product.html',
  },
  { source: 'zh-cn/matrix_adjoint/index.html', destination: 'zh-cn/matrix_adjoint.html' },
  { source: 'zh-cn/unitary_observable/index.html', destination: 'zh-cn/unitary_observable.html' },
  {
    source: 'zh-cn/uncertainty_principle/index.html',
    destination: 'zh-cn/uncertainty_principle.html',
  },
  {
    source: 'zh-cn/quantum_key_distribution/index.html',
    destination: 'zh-cn/quantum_key_distribution.html',
  },
  { source: 'zh-cn/bb84_protocol/index.html', destination: 'zh-cn/bb84_protocol.html' },
  { source: 'zh-cn/bb84_circuit/index.html', destination: 'zh-cn/bb84_circuit.html' },
  {
    source: 'zh-cn/multi_qubit_circle_notation/index.html',
    destination: 'zh-cn/multi_qubit_circle_notation.html',
  },
  {
    source: 'zh-cn/multi_qubit_superposition/index.html',
    destination: 'zh-cn/multi_qubit_superposition.html',
  },
  {
    source: 'zh-cn/multi_qubit_operation/index.html',
    destination: 'zh-cn/multi_qubit_operation.html',
  },
  { source: 'zh-cn/operator_pair/index.html', destination: 'zh-cn/operator_pair.html' },
  {
    source: 'zh-cn/random_byte_generator/index.html',
    destination: 'zh-cn/random_byte_generator.html',
  },
  {
    source: 'zh-cn/multi_qubit_phase_gate/index.html',
    destination: 'zh-cn/multi_qubit_phase_gate.html',
  },
  {
    source: 'zh-cn/partial_measurement/index.html',
    destination: 'zh-cn/partial_measurement.html',
  },
  { source: 'zh-cn/swap_gate/index.html', destination: 'zh-cn/swap_gate.html' },
  { source: 'zh-cn/cnot_gate/index.html', destination: 'zh-cn/cnot_gate.html' },
  { source: 'zh-cn/swap_from_cnots/index.html', destination: 'zh-cn/swap_from_cnots.html' },
  { source: 'zh-cn/cphase/index.html', destination: 'zh-cn/cphase.html' },
  { source: 'zh-cn/entanglement/index.html', destination: 'zh-cn/entanglement.html' },
  {
    source: 'zh-cn/tensor_product_state/index.html',
    destination: 'zh-cn/tensor_product_state.html',
  },
  {
    source: 'zh-cn/tensor_product_gates/index.html',
    destination: 'zh-cn/tensor_product_gates.html',
  },
  { source: 'zh-cn/entangled_state/index.html', destination: 'zh-cn/entangled_state.html' },
  { source: 'zh-cn/disentangle/index.html', destination: 'zh-cn/disentangle.html' },
  {
    source: 'zh-cn/entanglement_operation/index.html',
    destination: 'zh-cn/entanglement_operation.html',
  },
  {
    source: 'zh-cn/discriminating_bell_states/index.html',
    destination: 'zh-cn/discriminating_bell_states.html',
  },
  {
    source: 'zh-cn/superdense_coding_circuit/index.html',
    destination: 'zh-cn/superdense_coding_circuit.html',
  },
  {
    source: 'zh-cn/teleportation_circuit/index.html',
    destination: 'zh-cn/teleportation_circuit.html',
  },
  {
    source: 'zh-cn/cascading_teleportation/index.html',
    destination: 'zh-cn/cascading_teleportation.html',
  },
  {
    source: 'zh-cn/long_distance_entanglement/index.html',
    destination: 'zh-cn/long_distance_entanglement.html',
  },
  {
    source: 'zh-cn/bell_inequality_e91/index.html',
    destination: 'zh-cn/bell_inequality_e91.html',
  },
  { source: 'zh-cn/increment_circuit/index.html', destination: 'zh-cn/increment_circuit.html' },
  { source: 'zh-cn/decrement_circuit/index.html', destination: 'zh-cn/decrement_circuit.html' },
  { source: 'zh-cn/addition_circuit/index.html', destination: 'zh-cn/addition_circuit.html' },
  {
    source: 'zh-cn/subtraction_circuit/index.html',
    destination: 'zh-cn/subtraction_circuit.html',
  },
  {
    source: 'zh-cn/multiplication_circuit/index.html',
    destination: 'zh-cn/multiplication_circuit.html',
  },
  { source: 'zh-cn/uncompute/index.html', destination: 'zh-cn/uncompute.html' },
  { source: 'zh-cn/quantum_logic/index.html', destination: 'zh-cn/quantum_logic.html' },
  {
    source: 'zh-cn/superposition_quantum_logic/index.html',
    destination: 'zh-cn/superposition_quantum_logic.html',
  },
  { source: 'zh-cn/phase_logic/index.html', destination: 'zh-cn/phase_logic.html' },
  {
    source: 'zh-cn/phase_logic_combination/index.html',
    destination: 'zh-cn/phase_logic_combination.html',
  },
  { source: 'zh-cn/sat/index.html', destination: 'zh-cn/sat.html' },
  { source: 'zh-cn/deutsch_algorithm/index.html', destination: 'zh-cn/deutsch_algorithm.html' },
  {
    source: 'zh-cn/deutsch_jozsa_algorithm/index.html',
    destination: 'zh-cn/deutsch_jozsa_algorithm.html',
  },
  { source: 'zh-cn/simons_algorithm/index.html', destination: 'zh-cn/simons_algorithm.html' },
  { source: 'zh-cn/grover_iam/index.html', destination: 'zh-cn/grover_iam.html' },
  { source: 'zh-cn/grover_iteration/index.html', destination: 'zh-cn/grover_iteration.html' },
  {
    source: 'zh-cn/multiple_marked_values/index.html',
    destination: 'zh-cn/multiple_marked_values.html',
  },
  {
    source: 'zh-cn/grover_iam_indetail/index.html',
    destination: 'zh-cn/grover_iam_indetail.html',
  },
  {
    source: 'zh-cn/readout_of_patterns/index.html',
    destination: 'zh-cn/readout_of_patterns.html',
  },
  { source: 'zh-cn/inverse_qft/index.html', destination: 'zh-cn/inverse_qft.html' },
  { source: 'zh-cn/inside_the_qft/index.html', destination: 'zh-cn/inside_the_qft.html' },
  { source: 'zh-cn/qft_adder/index.html', destination: 'zh-cn/qft_adder.html' },
  { source: 'zh-cn/eigenphases/index.html', destination: 'zh-cn/eigenphases.html' },
  {
    source: 'zh-cn/quantum_phase_estimation_circuit/index.html',
    destination: 'zh-cn/quantum_phase_estimation_circuit.html',
  },
  { source: 'zh-cn/phase_kickback/index.html', destination: 'zh-cn/phase_kickback.html' },
  { source: 'zh-cn/qpe_output/index.html', destination: 'zh-cn/qpe_output.html' },
  { source: 'zh-cn/shor_hsp/index.html', destination: 'zh-cn/shor_hsp.html' },
  { source: 'zh-cn/shor_fx/index.html', destination: 'zh-cn/shor_fx.html' },
  { source: 'zh-cn/shor_r/index.html', destination: 'zh-cn/shor_r.html' },
  { source: 'zh-cn/shor_u/index.html', destination: 'zh-cn/shor_u.html' },
  { source: 'zh-cn/shor_qft/index.html', destination: 'zh-cn/shor_qft.html' },
  {
    source: 'zh-cn/complexity_classes/index.html',
    destination: 'zh-cn/complexity_classes.html',
  },
  { source: 'zh-cn/decoherence/index.html', destination: 'zh-cn/decoherence.html' },
  { source: 'zh-cn/bit_flip_code/index.html', destination: 'zh-cn/bit_flip_code.html' },
  { source: 'zh-cn/phase_flip_code/index.html', destination: 'zh-cn/phase_flip_code.html' },
  {
    source: 'zh-cn/no_cloning_theorem_proof/index.html',
    destination: 'zh-cn/no_cloning_theorem_proof.html',
  },
]
const sharedAssets = ['_astro', 'qni-webgpu', 'qni-favicon.ico', 'mathjax']

async function assertRegularPath(root, relPath) {
  const parts = relPath.split('/')
  if (parts.some((part) => part === '' || part === '..' || part === '.' || part.includes('\\')))
    throw new Error(`Invalid path: ${relPath}`)
  for (let i = 1; i <= parts.length; i++) {
    const current = join(root, ...parts.slice(0, i))
    const stat = await lstat(current)
    if (i < parts.length ? !stat.isDirectory() : !stat.isFile())
      throw new Error(`Only regular files/directories are allowed: ${current}`)
  }
}

async function compose() {
  if (process.argv.length !== 4)
    throw new Error('Usage: node scripts/compose-introduction.mjs OLD_SITE MIGRATION_DIST')
  const [site, migration] = process.argv.slice(2).map((path) => resolve(path))
  if (
    [relative(site, migration), relative(migration, site)].some(
      (path) => path !== '..' && !path.startsWith(`..${sep}`)
    )
  ) {
    throw new Error('Old site and migration output must be separate directories')
  }
  for (const root of [site, migration]) {
    if (!(await lstat(root)).isDirectory()) throw new Error(`Not a directory: ${root}`)
  }
  if (!(await lstat(join(site, 'index.html'))).isFile())
    throw new Error('Old site index.html is required')
  const images = new Set()
  for (const { source: page } of syncedPages) {
    await assertRegularPath(migration, page)
    const html = await readFile(join(migration, page), 'utf8')
    for (const match of html.matchAll(/(?:\/qni\/|\.\/)?(images\/[^"'?#\s>]+)/g)) {
      const image = match[1]
      // Do not let HTML paths escape the image tree or traverse symlink parents.
      const parts = image.split('/')
      if (parts.some((part) => part === '..' || part === '.' || part.includes('\\')))
        throw new Error(`Invalid image path: ${image}`)
      let exists = true
      for (let i = 1; i <= parts.length; i++) {
        const path = join(migration, ...parts.slice(0, i))
        const stat = await lstat(path).catch((error) => {
          if (error.code !== 'ENOENT') throw error
        })
        if (!stat) {
          exists = false
          break
        }
        if (i < parts.length ? !stat.isDirectory() : !stat.isFile())
          throw new Error(`Only regular files/directories are allowed: ${path}`)
      }
      if (exists) images.add(image)
    }
  }
  const entries = [
    ...syncedPages.map(({ source, destination }) => ({ source, destination, replaceable: true })),
    ...[...images].map((image) => ({ source: image, destination: image, replaceable: true })),
  ]
  async function collectShared(file) {
    const source = join(migration, file)
    const stat = await lstat(source)
    if (stat.isDirectory()) {
      const children = await readdir(source)
      if (!children.length) throw new Error(`Empty required asset directory: ${file}`)
      for (const child of children) await collectShared(join(file, child))
    } else if (stat.isFile()) {
      entries.push({ source: file, destination: file, replaceable: false })
    } else {
      throw new Error(`Only regular files/directories are allowed: ${source}`)
    }
  }
  for (const file of sharedAssets) await collectShared(file)

  // Preflight every collision before changing any destination file.
  const toWrite = []
  let addedCount = 0
  for (const entry of entries) {
    const parts = entry.destination.split('/')
    for (let i = 1; i < parts.length; i++) {
      const parent = join(site, ...parts.slice(0, i))
      const stat = await lstat(parent).catch((error) => {
        if (error.code !== 'ENOENT') throw error
      })
      if (stat && !stat.isDirectory())
        throw new Error(`Asset collision: ${parent} is not a directory`)
    }
    const destination = join(site, entry.destination)
    const stat = await lstat(destination).catch((error) => {
      if (error.code !== 'ENOENT') throw error
    })
    if (stat) {
      if (!stat.isFile())
        throw new Error(`Asset collision: ${entry.destination} is not a regular file`)
      if (
        !entry.replaceable &&
        !(await readFile(destination)).equals(await readFile(join(migration, entry.source)))
      ) {
        throw new Error(
          `Asset collision: ${entry.destination} differs from the legacy output; refusing to overwrite`
        )
      }
      if (entry.replaceable) toWrite.push(entry)
    } else {
      addedCount += 1
      toWrite.push(entry)
    }
  }
  for (const entry of toWrite) {
    await mkdir(dirname(join(site, entry.destination)), { recursive: true })
    await copyFile(join(migration, entry.source), join(site, entry.destination))
  }
  console.log(
    `Composed tutorial pages into ${site}; added ${addedCount} files; synced ${syncedPages
      .map((p) => `${p.source} -> ${p.destination}`)
      .join(', ')} and ${images.size} referenced images; other legacy files unchanged`
  )
}

compose().catch((error) => {
  console.error(error.message)
  process.exitCode = 1
})
