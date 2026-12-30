#include <stdio.h>

float calculate_percentage(int part, int total) {
    if (total == 0) {
        return 0.0;
    }
    return ((float)part / total) * 100.0f;
}

int main(void) {
    int correct_answers = 17;
    int total_questions = 20;
    float score_percent = calculate_percentage(correct_answers, total_questions);

    printf("Correct: %d / %d\n", correct_answers, total_questions);
    printf("Expected percentage: 85.00%%\n");
    printf("Actual percentage: %.2f%%\n", score_percent);
    printf("As integer display: %d\n", correct_answers);

    return 0;
}
