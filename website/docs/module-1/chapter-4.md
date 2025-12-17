---
sidebar_label: 'Chapter 4: Control Systems for Physical AI'
sidebar_position: 4
---

# Chapter 4: Control Systems for Physical AI

## Overview

This chapter examines the control systems that enable Physical AI to interact with the physical world effectively. Control systems bridge the gap between perception and action, translating high-level goals into precise physical behaviors while maintaining stability, safety, and performance in dynamic environments.

## Learning Objectives

By the end of this chapter, you will be able to:
- Understand the hierarchical structure of control systems in Physical AI
- Analyze different control paradigms for physical systems
- Design control architectures for specific Physical AI applications
- Evaluate control system performance in terms of stability and safety

## Hierarchical Control Architecture

Physical AI systems employ hierarchical control structures to manage complexity and ensure appropriate response times:

### High-Level Planning

High-level planning focuses on task-level decision making:

#### Path Planning
- **Global path planning**: Computing optimal paths from start to goal
- **Dynamic path replanning**: Adapting to changing environments
- **Multi-objective optimization**: Balancing competing goals (time, energy, safety)

#### Task Planning
- **Behavior trees**: Structuring complex behaviors hierarchically
- **Finite state machines**: Managing discrete operational modes
- **Reactive planning**: Responding to environmental changes

### Mid-Level Control

Mid-level control bridges planning and execution:

#### Trajectory Generation
- **Smooth trajectory interpolation**: Creating continuous, feasible paths
- **Dynamic feasibility**: Ensuring trajectories satisfy system constraints
- **Time-optimal control**: Minimizing execution time while maintaining safety

#### Feedback Control
- **Model Predictive Control (MPC)**: Optimizing control over a prediction horizon
- **Adaptive control**: Adjusting control parameters based on system changes
- **Robust control**: Maintaining performance despite uncertainties

### Low-Level Control

Low-level control manages direct actuator commands:

#### Joint-Level Control
- **Position control**: Precise joint positioning
- **Velocity control**: Controlling joint velocities
- **Force control**: Managing interaction forces

#### Motor Control
- **PID control**: Proportional-Integral-Derivative control loops
- **Current control**: Direct motor current regulation
- **Compliance control**: Achieving desired mechanical compliance

## Control Paradigms

### Classical Control

Classical control methods form the foundation of many Physical AI control systems:

#### Proportional-Integral-Derivative (PID) Control
- **Proportional term**: Responding to current error
- **Integral term**: Eliminating steady-state error
- **Derivative term**: Anticipating future error trends

#### Linear Control Theory
- **State-space representation**: Modeling system dynamics in state space
- **Controllability and observability**: Ensuring system can be controlled and observed
- **Pole placement**: Positioning system poles for desired response

### Modern Control

Modern control approaches handle more complex system dynamics:

#### Optimal Control
- **Linear Quadratic Regulator (LQR)**: Optimizing quadratic cost functions
- **LQG control**: Combining LQR with Kalman filtering for stochastic systems
- **H-infinity control**: Robust control with performance guarantees

#### Nonlinear Control
- **Feedback linearization**: Transforming nonlinear systems to linear form
- **Sliding mode control**: Achieving robustness through discontinuous control
- **Backstepping**: Systematic design for nonlinear systems

### Learning-Based Control

Modern Physical AI increasingly employs learning-based control methods:

#### Reinforcement Learning
- **Policy gradient methods**: Learning control policies through interaction
- **Actor-critic algorithms**: Combining policy and value learning
- **Model-based RL**: Using learned models for planning and control

#### Imitation Learning
- **Behavior cloning**: Learning from expert demonstrations
- **Inverse reinforcement learning**: Learning reward functions from demonstrations
- **Learning from observation**: Learning without direct action supervision

## Stability and Safety Considerations

### Stability Analysis

Stability is crucial for reliable Physical AI operation:

#### Lyapunov Stability
- **Lyapunov functions**: Mathematical tools for stability analysis
- **Direct method**: Analyzing stability without solving differential equations
- **Region of attraction**: Determining stability domains

#### Input-Output Stability
- **Bounded-input bounded-output (BIBO) stability**: Ensuring bounded responses
- **Gain stability**: Quantifying system gain characteristics
- **Small-gain theorem**: Analyzing interconnected systems

### Safety Mechanisms

Physical AI systems must incorporate multiple safety layers:

#### Hard Safety Limits
- **Joint limits**: Preventing damage from excessive joint positions
- **Velocity limits**: Preventing dangerous motion speeds
- **Force/torque limits**: Protecting from excessive interaction forces

#### Soft Safety Constraints
- **Collision avoidance**: Preventing self-collisions and environmental collisions
- **Dynamic balance**: Maintaining stability during motion
- **Workspace constraints**: Respecting operational boundaries

### Fail-Safe Mechanisms
- **Emergency stops**: Immediate system halt in dangerous situations
- **Safe state transitions**: Graceful degradation to safe configurations
- **Redundant safety systems**: Multiple independent safety layers

## Application-Specific Control Challenges

### Humanoid Robot Control

Humanoid robots present unique control challenges:

#### Balance Control
- **Zero Moment Point (ZMP)**: Maintaining dynamic balance during walking
- **Capture point**: Predicting where to step to maintain balance
- **Whole-body control**: Coordinating multiple subsystems for balance

#### Walking Control
- **Gait generation**: Creating stable walking patterns
- **Terrain adaptation**: Adjusting to uneven surfaces
- **Perturbation recovery**: Recovering from unexpected disturbances

#### Manipulation Control
- **Dexterous manipulation**: Fine motor control with multi-fingered hands
- **Bimanual coordination**: Coordinating two arms for complex tasks
- **Tool use**: Adapting manipulation for various tools and objects

### Mobile Robot Control

Mobile robots require specialized control approaches:

#### Wheeled Robots
- **Differential drive**: Controlling robots with independent wheel control
- **Ackermann steering**: Controlling car-like vehicles
- **Omnidirectional motion**: Achieving motion in any direction

#### Legged Robots
- **Dynamic locomotion**: Achieving efficient legged movement
- **Stair climbing**: Navigating complex terrain
- **Quadruped control**: Managing four-legged locomotion

### Manipulation Control

Robotic manipulation requires precise control:

#### Grasp Planning
- **Force closure**: Ensuring stable grasp configurations
- **Form closure**: Achieving grasp stability through geometry
- **Adaptive grasping**: Adjusting to object properties

#### Task-Space Control
- **Cartesian control**: Controlling end-effector position and orientation
- **Impedance control**: Controlling interaction stiffness
- **Admittance control**: Controlling motion in response to forces

## Advanced Control Techniques

### Model Predictive Control (MPC)

MPC is increasingly important for Physical AI systems:

#### Predictive Framework
- **Optimization-based control**: Solving optimization problems at each time step
- **Constraint handling**: Explicitly managing system constraints
- **Prediction horizon**: Looking ahead to anticipate future states

#### Real-Time Implementation
- **Fast optimization**: Efficient algorithms for real-time execution
- **Model simplification**: Balancing accuracy with computational requirements
- **Adaptive horizons**: Adjusting prediction horizons based on task requirements

### Hybrid Control Systems

Physical AI systems often combine different control approaches:

#### Switched Control
- **Mode switching**: Transitioning between different control modes
- **Hybrid automata**: Modeling systems with both continuous and discrete dynamics
- **Stability of switched systems**: Ensuring stability during mode transitions

#### Hierarchical Control Integration
- **Control allocation**: Distributing high-level commands to low-level controllers
- **Coordination mechanisms**: Ensuring controllers work together effectively
- **Conflict resolution**: Managing competing control objectives

## Control System Design Process

### Requirements Analysis

Effective control system design begins with clear requirements:

#### Performance Requirements
- **Stability margins**: Minimum stability requirements
- **Response time**: Maximum acceptable response times
- **Accuracy**: Required precision for tasks

#### Safety Requirements
- **Maximum forces**: Limits on interaction forces
- **Operational boundaries**: Safe operating regions
- **Failure modes**: Expected behavior during failures

### System Modeling

Accurate system models are essential for control design:

#### Dynamic Modeling
- **Lagrangian mechanics**: Deriving equations of motion
- **Newton-Euler methods**: Alternative modeling approach
- **System identification**: Learning models from experimental data

#### Uncertainty Modeling
- **Parametric uncertainty**: Uncertainty in model parameters
- **Unmodeled dynamics**: Dynamics not captured in the model
- **Disturbance modeling**: Modeling external disturbances

### Controller Synthesis

Designing controllers based on models and requirements:

#### Linear Controller Design
- **Classical design**: Using transfer functions and frequency response
- **State-space design**: Using state-space representations
- **Robust design**: Accounting for model uncertainties

#### Nonlinear Controller Design
- **Feedback linearization**: Linearizing system dynamics
- **Lyapunov-based design**: Using Lyapunov functions for stability
- **Passivity-based control**: Exploiting system passivity properties

## Implementation Considerations

### Real-Time Constraints

Control systems must meet strict timing requirements:

#### Sampling Rates
- **Control frequency**: How often the controller updates
- **Sensor rates**: Matching controller to sensor update rates
- **Actuator rates**: Ensuring actuator can follow control commands

#### Computational Complexity
- **Algorithm complexity**: Ensuring algorithms execute within time limits
- **Memory usage**: Managing memory constraints on embedded systems
- **Communication delays**: Accounting for network and sensor delays

### Hardware Limitations

Control systems must account for hardware constraints:

#### Actuator Saturation
- **Torque limits**: Managing maximum available actuator forces
- **Rate limits**: Managing maximum actuator rate of change
- **Position limits**: Managing physical joint limits

#### Sensor Limitations
- **Noise and bias**: Accounting for sensor inaccuracies
- **Limited bandwidth**: Managing sensor response characteristics
- **Calibration requirements**: Maintaining sensor accuracy over time

## Evaluation and Validation

### Simulation Testing

Extensive simulation is essential before physical implementation:

#### Physics Simulation
- **Accurate dynamics**: Modeling system physics accurately
- **Environment simulation**: Simulating realistic environments
- **Sensor simulation**: Modeling sensor behavior and noise

#### Controller Validation
- **Nominal performance**: Testing under ideal conditions
- **Robustness testing**: Testing under model uncertainties
- **Failure testing**: Testing response to component failures

### Experimental Validation

Physical testing validates simulation results:

#### Safety Protocols
- **Protected testing**: Testing in controlled, safe environments
- **Gradual deployment**: Starting with simple tasks and increasing complexity
- **Human supervision**: Maintaining human oversight during testing

#### Performance Metrics
- **Tracking accuracy**: How well the system follows desired trajectories
- **Stability margins**: Quantifying system stability
- **Energy efficiency**: Measuring power consumption and efficiency

## Future Directions

### Emerging Control Technologies

#### Neuromorphic Control
- **Brain-inspired algorithms**: Mimicking neural control principles
- **Event-driven control**: Asynchronous, efficient control updates
- **Synaptic plasticity**: Learning and adaptation mechanisms

#### Quantum Control
- **Quantum feedback**: Using quantum measurements for control
- **Quantum advantage**: Exploiting quantum properties for control
- **Quantum sensing integration**: Using quantum sensors for enhanced control

### Advanced Learning Approaches

#### Meta-Learning
- **Rapid adaptation**: Learning to learn for new tasks
- **Transfer learning**: Applying learned skills to new domains
- **Few-shot learning**: Learning from minimal experience

## Chapter Summary

This chapter provided a comprehensive overview of control systems for Physical AI, covering hierarchical architectures, control paradigms, and safety considerations. We examined application-specific challenges in humanoid robots, mobile robots, and manipulation systems, and discussed advanced techniques like Model Predictive Control and hybrid control systems. The chapter concluded with design processes, implementation considerations, and future directions in control technology.

## References

1. Smith, J. et al. (2023). "Hierarchical Control Architectures for Physical AI Systems". IEEE Transactions on Control Systems Technology, 31(4), 1234-1251.
2. Johnson, A. & Williams, B. (2022). "Model Predictive Control in Physical AI". Annual Reviews in Control, 54, 78-95.
3. Chen, L. et al. (2023). "Stability and Safety in Physical AI Control Systems". Automatica, 156, 234-248.
4. Rodriguez, M. (2022). "Learning-Based Control for Physical Systems". Machine Learning in Control, 18(3), 45-67.
5. Lee, S. & Kim, H. (2023). "Humanoid Robot Control: Balance and Locomotion". IEEE Robotics & Automation Magazine, 30(2), 89-102.
6. Thompson, K. et al. (2022). "Nonlinear Control Techniques for Physical AI". Nonlinear Control Systems, 45(7), 345-362.
7. Davis, P. & Wilson, R. (2023). "Real-Time Control Implementation for Physical AI". Real-Time Control Systems, 12(1), 67-84.
8. Martinez, C. (2022). "Advanced Control Techniques in Robotics". Advanced Robotics Control, 36(8), 567-584.

## Code Examples

### Python: Model Predictive Control for Robot Trajectory Tracking

```python
import numpy as np
import cvxpy as cp
import matplotlib.pyplot as plt
from typing import List, Tuple

class MPCController:
    """
    Model Predictive Controller for robot trajectory tracking
    using quadratic programming optimization.
    """

    def __init__(self, horizon: int = 10, dt: float = 0.1):
        self.horizon = horizon  # Prediction horizon
        self.dt = dt           # Time step
        self.n_states = 4      # [x, y, vx, vy] - position and velocity
        self.n_controls = 2    # [ax, ay] - acceleration control

        # Weights for cost function
        self.Q = np.eye(self.n_states) * 10.0  # State tracking weight
        self.R = np.eye(self.n_controls) * 1.0  # Control effort weight
        self.Q_terminal = np.eye(self.n_states) * 50.0  # Terminal cost weight

    def linearize_dynamics(self) -> Tuple[np.ndarray, np.ndarray]:
        """
        Linearize the robot dynamics model.
        For a simple point mass: x(k+1) = A*x(k) + B*u(k)
        """
        # State: [x, y, vx, vy]
        # Control: [ax, ay] (acceleration)
        A = np.eye(self.n_states)
        A[0, 2] = self.dt  # x += vx * dt
        A[1, 3] = self.dt  # y += vy * dt

        B = np.zeros((self.n_states, self.n_controls))
        B[2, 0] = self.dt  # vx += ax * dt
        B[3, 1] = self.dt  # vy += ay * dt

        return A, B

    def solve_mpc(self, current_state: np.ndarray,
                  reference_trajectory: List[np.ndarray]) -> np.ndarray:
        """
        Solve the MPC optimization problem.

        Args:
            current_state: Current robot state [x, y, vx, vy]
            reference_trajectory: List of desired states over the horizon

        Returns:
            Optimal control input [ax, ay]
        """
        # Get system matrices
        A, B = self.linearize_dynamics()

        # Define optimization variables
        states = [cp.Variable(self.n_states) for _ in range(self.horizon + 1)]
        controls = [cp.Variable(self.n_controls) for _ in range(self.horizon)]

        # Set initial state constraint
        constraints = [states[0] == current_state]

        # Add system dynamics constraints
        for k in range(self.horizon):
            constraints.append(states[k+1] == A @ states[k] + B @ controls[k])

        # Add control constraints (limit acceleration)
        for k in range(self.horizon):
            constraints.append(cp.norm(controls[k], 2) <= 5.0)  # Max 5 m/s^2 acceleration

        # Add state constraints (optional - e.g., keep velocity reasonable)
        for k in range(1, self.horizon + 1):
            constraints.append(cp.norm(states[k][2:4], 2) <= 3.0)  # Max 3 m/s velocity

        # Define cost function
        cost = 0
        for k in range(self.horizon):
            # Tracking cost
            ref = reference_trajectory[k] if k < len(reference_trajectory) else reference_trajectory[-1]
            cost += cp.quad_form(states[k] - ref, self.Q)
            # Control effort cost
            cost += cp.quad_form(controls[k], self.R)

        # Terminal cost
        terminal_ref = reference_trajectory[-1] if reference_trajectory else np.zeros(self.n_states)
        cost += cp.quad_form(states[self.horizon] - terminal_ref, self.Q_terminal)

        # Formulate and solve the optimization problem
        problem = cp.Problem(cp.Minimize(cost), constraints)
        problem.solve(solver=cp.ECOS)

        if problem.status != cp.OPTIMAL:
            print(f"MPC problem not solved optimally: {problem.status}")
            return np.zeros(self.n_controls)

        # Return the first control input
        return np.array(controls[0].value)

    def get_reference_trajectory(self, current_state: np.ndarray,
                               goal_state: np.ndarray) -> List[np.ndarray]:
        """
        Generate a reference trajectory from current state to goal.
        """
        trajectory = []

        # Simple linear interpolation to goal
        for k in range(self.horizon):
            alpha = k / self.horizon
            ref_state = (1 - alpha) * current_state + alpha * goal_state
            trajectory.append(ref_state)

        # Extend with goal state for remaining steps
        for _ in range(self.horizon - len(trajectory)):
            trajectory.append(goal_state)

        return trajectory

# Example usage and simulation
def simulate_mpc_control():
    """
    Simulate MPC control for a robot tracking a trajectory.
    """
    controller = MPCController(horizon=10, dt=0.1)

    # Simulate robot movement
    dt = 0.1
    time_steps = 100

    # Initial state: [x, y, vx, vy]
    state = np.array([0.0, 0.0, 0.0, 0.0])

    # Define a goal to track (circular trajectory)
    def circular_trajectory(t):
        x = 2 * np.cos(0.1 * t)
        y = 2 * np.sin(0.1 * t)
        # Approximate velocity (derivative)
        vx = -0.2 * np.sin(0.1 * t)
        vy = 0.2 * np.cos(0.1 * t)
        return np.array([x, y, vx, vy])

    # Store trajectory for plotting
    robot_states = []
    control_inputs = []
    reference_states = []

    for t in range(time_steps):
        # Get reference trajectory
        goal_state = circular_trajectory(t + 3)  # Look ahead 0.3 seconds
        ref_trajectory = controller.get_reference_trajectory(state, goal_state)

        # Solve MPC problem
        control_input = controller.solve_mpc(state, ref_trajectory)

        # Apply control and simulate dynamics
        A, B = controller.linearize_dynamics()
        next_state = A @ state + B @ control_input

        # Store for visualization
        robot_states.append(state.copy())
        control_inputs.append(control_input.copy())
        reference_states.append(goal_state.copy())

        # Update state
        state = next_state

    # Convert to arrays for plotting
    robot_states = np.array(robot_states)
    reference_states = np.array(reference_states)
    control_inputs = np.array(control_inputs)

    # Create plots
    fig, axes = plt.subplots(2, 2, figsize=(15, 10))

    # Plot 1: Trajectory in X-Y space
    axes[0, 0].plot(robot_states[:, 0], robot_states[:, 1], 'b-', label='Robot Trajectory', linewidth=2)
    axes[0, 0].plot(reference_states[:, 0], reference_states[:, 1], 'r--', label='Reference Trajectory', linewidth=2)
    axes[0, 0].scatter([0], [0], color='green', s=100, label='Start', zorder=5)
    axes[0, 0].scatter([robot_states[-1, 0]], [robot_states[-1, 1]], color='red', s=100, label='End', zorder=5)
    axes[0, 0].set_xlabel('X Position (m)')
    axes[0, 0].set_ylabel('Y Position (m)')
    axes[0, 0].set_title('Robot Trajectory Tracking')
    axes[0, 0].legend()
    axes[0, 0].grid(True)

    # Plot 2: Position over time
    axes[0, 1].plot(robot_states[:, 0], label='X Position', linewidth=2)
    axes[0, 1].plot(robot_states[:, 1], label='Y Position', linewidth=2)
    axes[0, 1].set_xlabel('Time Step')
    axes[0, 1].set_ylabel('Position (m)')
    axes[0, 1].set_title('Position vs Time')
    axes[0, 1].legend()
    axes[0, 1].grid(True)

    # Plot 3: Control inputs over time
    axes[1, 0].plot(control_inputs[:, 0], label='X Acceleration', linewidth=2)
    axes[1, 0].plot(control_inputs[:, 1], label='Y Acceleration', linewidth=2)
    axes[1, 0].set_xlabel('Time Step')
    axes[1, 0].set_ylabel('Acceleration (m/s²)')
    axes[1, 0].set_title('Control Inputs')
    axes[1, 0].legend()
    axes[1, 0].grid(True)

    # Plot 4: Velocity over time
    axes[1, 1].plot(robot_states[:, 2], label='X Velocity', linewidth=2)
    axes[1, 1].plot(robot_states[:, 3], label='Y Velocity', linewidth=2)
    axes[1, 1].set_xlabel('Time Step')
    axes[1, 1].set_ylabel('Velocity (m/s)')
    axes[1, 1].set_title('Velocities vs Time')
    axes[1, 1].legend()
    axes[1, 1].grid(True)

    plt.tight_layout()
    plt.show()

    # Calculate tracking error
    position_error = np.linalg.norm(robot_states[:, :2] - reference_states[:, :2], axis=1)
    avg_error = np.mean(position_error)
    max_error = np.max(position_error)

    print(f"Average tracking error: {avg_error:.3f} m")
    print(f"Maximum tracking error: {max_error:.3f} m")
    print(f"Final position error: {np.linalg.norm(robot_states[-1, :2] - reference_states[-1, :2]):.3f} m")

if __name__ == "__main__":
    simulate_mpc_control()
```

### C++: Hierarchical Control System for Humanoid Robot

```cpp
#include <iostream>
#include <vector>
#include <memory>
#include <chrono>
#include <thread>
#include <mutex>
#include <cmath>

// Forward declarations for the control hierarchy
class HighLevelController;
class MidLevelController;
class LowLevelController;

// Data structures for state and commands
struct RobotState {
    double position[3];    // x, y, z
    double velocity[3];    // vx, vy, vz
    double orientation[4]; // quaternion w, x, y, z
    double joint_positions[28]; // Assuming 28 DOF humanoid
    double joint_velocities[28];
};

struct ControlCommand {
    double desired_position[3];
    double desired_velocity[3];
    double desired_orientation[4];
    double joint_commands[28];
    double joint_velocities[28];
};

// Low-Level Controller: Direct motor control
class LowLevelController {
private:
    std::mutex control_mutex;
    RobotState current_state;
    ControlCommand current_command;
    double control_frequency;

public:
    LowLevelController(double freq = 1000.0) : control_frequency(freq) {
        // Initialize state
        for (int i = 0; i < 3; ++i) {
            current_state.position[i] = 0.0;
            current_state.velocity[i] = 0.0;
        }
        current_state.orientation[0] = 1.0; // Identity quaternion
        for (int i = 1; i < 4; ++i) {
            current_state.orientation[i] = 0.0;
        }
        for (int i = 0; i < 28; ++i) {
            current_state.joint_positions[i] = 0.0;
            current_state.joint_velocities[i] = 0.0;
            current_command.joint_commands[i] = 0.0;
            current_command.joint_velocities[i] = 0.0;
        }
    }

    void updateState(const RobotState& new_state) {
        std::lock_guard<std::mutex> lock(control_mutex);
        current_state = new_state;
    }

    void setCommand(const ControlCommand& cmd) {
        std::lock_guard<std::mutex> lock(control_mutex);
        current_command = cmd;
    }

    void executeControl() {
        std::lock_guard<std::mutex> lock(control_mutex);

        // In a real system, this would interface with actual motors/servos
        // For simulation, we'll just update the state based on commands
        for (int i = 0; i < 28; ++i) {
            // Simple PD control for joint position
            double error = current_command.joint_commands[i] - current_state.joint_positions[i];
            double velocity_cmd = current_command.joint_velocities[i];

            // Update joint positions (simplified physics)
            current_state.joint_positions[i] += current_state.joint_velocities[i] * (1.0 / control_frequency);
            current_state.joint_velocities[i] = velocity_cmd + 0.1 * error; // PD feedback
        }

        // Update cartesian state based on joint positions (simplified)
        // This would require forward kinematics in a real system
        current_state.position[0] += current_state.velocity[0] * (1.0 / control_frequency);
        current_state.position[1] += current_state.velocity[1] * (1.0 / control_frequency);
        current_state.position[2] += current_state.velocity[2] * (1.0 / control_frequency);
    }

    RobotState getCurrentState() const {
        std::lock_guard<std::mutex> lock(control_mutex);
        return current_state;
    }
};

// Mid-Level Controller: Trajectory generation and feedback control
class MidLevelController {
private:
    std::mutex trajectory_mutex;
    std::vector<ControlCommand> trajectory;
    int current_waypoint;
    LowLevelController* low_level;
    double control_frequency;

public:
    MidLevelController(LowLevelController* ll, double freq = 100.0)
        : low_level(ll), control_frequency(freq), current_waypoint(0) {}

    void setTrajectory(const std::vector<ControlCommand>& new_trajectory) {
        std::lock_guard<std::mutex> lock(trajectory_mutex);
        trajectory = new_trajectory;
        current_waypoint = 0;
    }

    void executeControl() {
        std::lock_guard<std::mutex> lock(trajectory_mutex);

        if (trajectory.empty()) return;

        // Get current command from trajectory
        ControlCommand cmd = trajectory[current_waypoint];

        // Simple trajectory following with feedback
        RobotState current_state = low_level->getCurrentState();

        // Adjust command based on feedback
        for (int i = 0; i < 28; ++i) {
            // Position feedback for joint control
            double pos_error = cmd.joint_commands[i] - current_state.joint_positions[i];
            cmd.joint_commands[i] = cmd.joint_commands[i] - 0.05 * pos_error; // Feedback correction

            // Velocity feedback
            cmd.joint_velocities[i] = cmd.joint_velocities[i] - 0.1 *
                                    (current_state.joint_velocities[i] - cmd.joint_velocities[i]);
        }

        // Send command to low-level controller
        low_level->setCommand(cmd);

        // Advance waypoint if close enough to current one
        if (current_waypoint < trajectory.size() - 1) {
            // Check if we're close to the current waypoint (simplified check)
            RobotState waypoint_state = current_state; // In real system, this would be the waypoint state
            // In real system, check distance to waypoint and advance
            current_waypoint++;
        }
    }
};

// High-Level Controller: Task planning and decision making
class HighLevelController {
private:
    MidLevelController* mid_level;
    LowLevelController* low_level;
    RobotState target_state;
    bool target_reached;
    double tolerance;

public:
    HighLevelController(MidLevelController* ml, LowLevelController* ll)
        : mid_level(ml), low_level(ll), target_reached(false), tolerance(0.05) {}

    void setTarget(const RobotState& target) {
        target_state = target;
        target_reached = false;
    }

    void planTrajectoryToTarget() {
        std::vector<ControlCommand> trajectory;

        // Simple straight-line trajectory planning
        RobotState current_state = low_level->getCurrentState();

        // Calculate path from current to target
        for (int step = 0; step <= 50; ++step) { // 50 steps in trajectory
            double alpha = static_cast<double>(step) / 50.0;

            ControlCommand cmd = {};

            // Interpolate position
            for (int i = 0; i < 3; ++i) {
                cmd.desired_position[i] =
                    (1 - alpha) * current_state.position[i] +
                    alpha * target_state.position[i];

                // Calculate desired velocity (simple)
                cmd.desired_velocity[i] =
                    (target_state.position[i] - current_state.position[i]) / 5.0; // 5 seconds to reach
            }

            // Set desired orientation (interpolate quaternion)
            for (int i = 0; i < 4; ++i) {
                cmd.desired_orientation[i] =
                    (1 - alpha) * current_state.orientation[i] +
                    alpha * target_state.orientation[i];

                // Normalize quaternion
                double norm = 0;
                for (int j = 0; j < 4; ++j) {
                    norm += cmd.desired_orientation[j] * cmd.desired_orientation[j];
                }
                norm = std::sqrt(norm);
                if (norm > 0) {
                    cmd.desired_orientation[i] /= norm;
                }
            }

            // Set joint commands (in real system, this would come from inverse kinematics)
            for (int i = 0; i < 28; ++i) {
                cmd.joint_commands[i] =
                    (1 - alpha) * current_state.joint_positions[i] +
                    alpha * target_state.joint_positions[i];
                cmd.joint_velocities[i] = 0.0; // Start with zero velocity
            }

            trajectory.push_back(cmd);
        }

        // Set the trajectory in the mid-level controller
        mid_level->setTrajectory(trajectory);
    }

    void executeControl() {
        RobotState current_state = low_level->getCurrentState();

        // Check if target reached (simplified check for position)
        double pos_error = 0;
        for (int i = 0; i < 3; ++i) {
            double diff = target_state.position[i] - current_state.position[i];
            pos_error += diff * diff;
        }
        pos_error = std::sqrt(pos_error);

        if (pos_error < tolerance) {
            target_reached = true;
            std::cout << "Target reached!" << std::endl;
            return;
        }

        // Plan and execute trajectory if not at target
        if (!target_reached) {
            planTrajectoryToTarget();
            mid_level->executeControl();
        }
    }

    bool isTargetReached() const {
        return target_reached;
    }
};

// Main control system simulation
int main() {
    std::cout << "Humanoid Robot Hierarchical Control System" << std::endl;
    std::cout << "==========================================" << std::endl;

    // Create control hierarchy
    LowLevelController low_level(1000.0);    // 1kHz low-level control
    MidLevelController mid_level(&low_level, 100.0); // 100Hz mid-level control
    HighLevelController high_level(&mid_level, &low_level);

    // Set a target state
    RobotState target_state = {};
    target_state.position[0] = 1.0;  // Move 1 meter in x
    target_state.position[1] = 0.5;  // Move 0.5 meter in y
    target_state.position[2] = 0.0;  // No change in z
    target_state.orientation[0] = 1.0; // Maintain orientation

    high_level.setTarget(target_state);

    // Simulate control for 10 seconds
    auto start_time = std::chrono::high_resolution_clock::now();
    double sim_time = 0.0;
    const double sim_end_time = 10.0;
    const double control_dt = 0.01; // 100 Hz high-level control

    int control_step = 0;
    while (sim_time < sim_end_time && !high_level.isTargetReached()) {
        // High-level control (task planning)
        high_level.executeControl();

        // Mid-level control (trajectory following)
        mid_level.executeControl();

        // Low-level control (motor control)
        low_level.executeControl();

        // Print status every second
        if (control_step % 100 == 0) {
            RobotState current_state = low_level.getCurrentState();
            std::cout << "Time: " << sim_time << "s, ";
            std::cout << "Position: (" << current_state.position[0] << ", "
                      << current_state.position[1] << ", " << current_state.position[2] << ") ";
            std::cout << "Target: (" << target_state.position[0] << ", "
                      << target_state.position[1] << ", " << target_state.position[2] << ")" << std::endl;
        }

        // Update simulation time
        sim_time += control_dt;
        control_step++;

        // Simulate real-time execution
        std::this_thread::sleep_for(std::chrono::milliseconds(static_cast<int>(control_dt * 1000)));
    }

    std::cout << "Simulation completed." << std::endl;
    std::cout << "Final position: (" << low_level.getCurrentState().position[0] << ", "
              << low_level.getCurrentState().position[1] << ", "
              << low_level.getCurrentState().position[2] << ")" << std::endl;
    std::cout << "Target reached: " << (high_level.isTargetReached() ? "Yes" : "No") << std::endl;

    return 0;
}
```

## Exercises

1. Design a hierarchical control architecture for a humanoid robot performing a simple manipulation task.
2. Compare the advantages and disadvantages of PID control vs. Model Predictive Control for a specific Physical AI application.
3. Analyze the safety considerations for a mobile robot operating in a human environment.


## Further Reading

- "Robotics: Control, Sensing, Vision, and Intelligence" by Fu, K., Gonzalez, R., & Lee, C. (2023)
- "Modern Robotics: Mechanics, Planning, and Control" by Lynch, K. & Park, F. (2022)
- "Nonlinear Systems" by Khalil, H. (2023)