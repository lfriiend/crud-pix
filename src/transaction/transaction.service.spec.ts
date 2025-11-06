import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { TransactionService } from './transaction.service';
import { Transaction } from './entities/transaction.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto'; // Importe o DTO

// Mock básico para o repositório
// Usamos jest.fn() para poder "espionar" e controlar o retorno dos métodos.
const mockTransactionRepository = {
  create: jest.fn(dto => dto), // Apenas retorna o DTO que foi passado para create
  save: jest.fn(entity => ({ id: 'mock-id-123', ...entity })), // Simula salvar e adiciona um ID
};

describe('TransactionService', () => {
  let service: TransactionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TransactionService,
        {
          provide: getRepositoryToken(Transaction),
          // Usamos o mock mais elaborado que criamos acima
          useValue: mockTransactionRepository, 
        },
      ],
    }).compile();

    service = module.get<TransactionService>(TransactionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  // --- NOVO TESTE: Para o método create() ---
  describe('create', () => {
    it('should successfully create a transaction and calculate fees', async () => {
      // 1. Arrange (Preparar os dados de entrada)
      const createDto: CreateTransactionDto = {
        value: 100,
        senderName: 'João Silva',
        senderDocument: '11122233344',
        senderAccountNumber: '12345-6',
        receiverName: 'Maria Souza',
      };

      // Cálculos que esperamos que o service faça
      const expectedBaseFee = 3.50;
      const expectedPercentageFee = createDto.value * 0.0399; // 100 * 0.0399 = 3.99
      const expectedTotalFee = expectedBaseFee + expectedPercentageFee; // 3.50 + 3.99 = 7.49
      const expectedTotalCharged = createDto.value + expectedTotalFee; // 100 + 7.49 = 107.49

      // 2. Act (Chamar o método que queremos testar)
      const result = await service.create(createDto);

      // 3. Assert (Verificar se o resultado está correto e se os mocks foram chamados)

      // Verifica se o método 'create' do repositório foi chamado corretamente
      expect(mockTransactionRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({ // Espera um objeto contendo
          ...createDto, // O DTO original
          fee: expectedTotalFee, // E as taxas calculadas
          totalCharged: expectedTotalCharged,
        }),
      );
      // const savedTransaction = await this.transactionRepository.save(newTransaction);

      // Verifica se o método 'save' do repositório foi chamado duas vezes
      // (uma para salvar, outra para atualizar com durationMs)
      expect(mockTransactionRepository.save).toHaveBeenCalledTimes(2);

      // Verifica as propriedades do objeto retornado pelo service
      expect(result).toBeDefined();
      expect(result.id).toEqual('mock-id-123'); // ID vindo do nosso mock do save
      expect(result.fee).toBeCloseTo(expectedTotalFee); // Usamos toBeCloseTo para números flutuantes
      expect(result.totalCharged).toBeCloseTo(expectedTotalCharged);
      expect(result.durationMs).toBeGreaterThanOrEqual(0); // Garante que foi calculado um tempo
    });
  });
});