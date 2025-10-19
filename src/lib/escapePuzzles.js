/*
 * Escape Room Puzzles
 *
 * This module defines the riddle‑based puzzles used by the escape
 * room experience. Each puzzle has a unique identifier, a riddle
 * description, a clue, the correct answer and a path to a themed
 * image stored in the project's public folder. Additional
 * metadata such as a short title could be added if desired. The
 * structure is intentionally simple; gameplay logic such as
 * tracking attempts and clue usage is managed within the page
 * component rather than here.
 */

export const puzzles = [
  {
    /**
     * A sneaky glitch in your code hiding like an insect. This
     * puzzle introduces the concept of a software bug.
     */
    id: 'bug',
    riddle:
      "I’m a sneaky glitch hiding in your code, causing chaos until it’s found and fixed. What am I?",
    clue:
      'Shares its name with an insect – in fact, a famous one (a moth) was literally found in a computer in 1947!',
    answer: 'bug',
    image: '/bug.png',
  },
  {
    /**
     * A protective barrier guarding your network. This puzzle
     * reinforces basic cybersecurity terminology.
     */
    id: 'firewall',
    riddle:
      'I guard your network with no bricks and no mortar, blocking intruders at your digital border. What am I?',
    clue:
      'It’s essentially a security barrier for your internet connection. Think of a wall protecting your computer from online threats.',
    answer: 'firewall',
    image: '/firewall.png',
  },
  {
    /**
     * A question about the global system of interconnected
     * networks. This puzzle helps students recall what powers the
     * modern Web.
     */
    id: 'internet',
    riddle:
      'I’m a network of networks, connecting billions of devices worldwide and carrying data at the speed of light. What am I?',
    clue:
      'It’s often called the “information superhighway,” and you’re almost certainly using it right now.',
    answer: 'internet',
    image: '/internet.png',
  },
  {
    /**
     * Binary code is the language of computers. This puzzle
     * invites students to think about how information is stored
     * digitally.
     */
    id: 'binary',
    riddle:
      'My alphabet has only two letters – 0 and 1 – yet it writes every program under the sun. What am I?',
    clue:
      'It’s the fundamental base‑2 language computers use for all data – everything is encoded in combinations of 0s and 1s.',
    answer: 'binary',
    image: '/binary.png',
  },
  {
    /**
     * The CPU is the central processing unit, or the brain of the
     * computer. This final puzzle emphasises basic hardware
     * knowledge.
     */
    id: 'cpu',
    riddle:
      'I’m the electronic “brain” of the computer, executing billions of operations per second to run your programs. What am I?',
    clue:
      'It’s a three‑letter acronym – the part of the PC that does the “thinking.” (Hint: CPU are the initials).',
    answer: 'cpu',
    image: '/cpu.png',
  },
];
