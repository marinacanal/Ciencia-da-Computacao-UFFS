
module multiplicador_fsm #(
    parameter N = 4
)(
    input wire clk,
    input wire reset,
    input wire start,

    input wire [N-1:0] A_in,
    input wire [N-1:0] B_in,

    output reg done,
    output wire [2*N-1:0] produto
);

    // Registradores
    reg [2*N-1:0] A_reg;
    reg [N-1:0] B_reg;
    reg [2*N-1:0] R_reg;

    // Estados da FSM
    localparam IDLE       = 3'b000;
    localparam TESTE      = 3'b001;
    localparam SOMA       = 3'b010;
    localparam DESLOCA_A  = 3'b011;
    localparam DESLOCA_B  = 3'b100;
    localparam FIM        = 3'b101;

    reg [2:0] estado;

    assign produto = R_reg;

    always @(posedge clk or posedge reset) begin

        if (reset) begin
            estado <= IDLE;
            A_reg <= 0;
            B_reg <= 0;
            R_reg <= 0;
            done <= 0;
        end

        else begin

            case (estado)

                // Aguarda início da multiplicação
                IDLE: begin
                    done <= 0;

                    if (start) begin
                        A_reg <= {{N{1'b0}}, A_in};
                        B_reg <= B_in;
                        R_reg <= 0;

                        estado <= TESTE;
                    end
                end

                // Verifica se B terminou e seu bit menos significativo
                TESTE: begin
                    if (B_reg == 0)
                        estado <= FIM;

                    else if (B_reg[0] == 1'b1)
                        estado <= SOMA;

                    else
                        estado <= DESLOCA_A;
                end

                // Soma A ao resultado
                SOMA: begin
                    R_reg <= R_reg + A_reg;
                    estado <= DESLOCA_A;
                end

                // Desloca A para a esquerda
                DESLOCA_A: begin
                    A_reg <= A_reg << 1;
                    estado <= DESLOCA_B;
                end

                // Desloca B para a direita
                DESLOCA_B: begin
                    B_reg <= B_reg >> 1;
                    estado <= TESTE;
                end

                // Finaliza a multiplicação
                FIM: begin
                    done <= 1'b1;

                    if (!start)
                        estado <= IDLE;
                end

                default: begin
                    estado <= IDLE;
                end

            endcase
        end
    end

endmodule
