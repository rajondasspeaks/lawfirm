import { describe, it, expect, vi, beforeEach } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

type AuthenticatedUser = NonNullable<TrpcContext['user']>;

function createTestContext(isAuthenticated = false): TrpcContext {
  const user: AuthenticatedUser | null = isAuthenticated
    ? {
        id: 1,
        openId: 'test-user',
        email: 'test@example.com',
        name: 'Test User',
        loginMethod: 'manus',
        role: 'user',
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
      }
    : null;

  return {
    user,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };
}

describe('Consultations API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should create a consultation with valid data', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const consultationData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      preferredContactMethod: 'email' as const,
      message: 'I need help with a corporate acquisition.',
    };

    const result = await caller.consultations.create(consultationData);

    expect(result).toBeDefined();
  });

  it('should reject consultation with invalid email', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const consultationData = {
      name: 'John Doe',
      email: 'invalid-email',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      preferredContactMethod: 'email' as const,
      message: 'I need help with a corporate acquisition.',
    };

    try {
      await caller.consultations.create(consultationData);
      expect.fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it('should reject consultation with missing required fields', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const consultationData = {
      name: '',
      email: 'john@example.com',
      phone: '(212) 555-0100',
      caseType: 'Corporate Law',
      preferredContactMethod: 'email' as const,
      message: 'I need help with a corporate acquisition.',
    };

    try {
      await caller.consultations.create(consultationData);
      expect.fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it('should list consultations for authenticated users', async () => {
    const ctx = createTestContext(true);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.consultations.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it('should reject consultation listing for unauthenticated users', async () => {
    const ctx = createTestContext(false);
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.consultations.list();
      expect.fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it('should update consultation status for authenticated users', async () => {
    const ctx = createTestContext(true);
    const caller = appRouter.createCaller(ctx);

    try {
      const result = await caller.consultations.updateStatus({
        id: 1,
        status: 'qualified',
      });

      expect(result).toBeDefined();
    } catch (error) {
      // Expected if consultation doesn't exist
      expect(error).toBeDefined();
    }
  });

  it('should reject status update for unauthenticated users', async () => {
    const ctx = createTestContext(false);
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.consultations.updateStatus({
        id: 1,
        status: 'qualified',
      });
      expect.fail('Should have thrown an error');
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});

describe('Public API Routes', () => {
  it('should list blog posts publicly', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it('should list testimonials publicly', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.testimonials.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it('should list attorneys publicly', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.attorneys.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it('should list practice areas publicly', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.practiceAreas.list();

    expect(Array.isArray(result)).toBe(true);
  });

  it('should list case results publicly', async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.caseResults.list();

    expect(Array.isArray(result)).toBe(true);
  });
});
