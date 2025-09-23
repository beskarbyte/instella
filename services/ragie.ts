export interface RagiePartition {
  id: string;
  name: string;
  // Add other properties based on the actual API response
}

export interface RagieApiResponse {
  success: boolean;
  data: {
    pagination: {
      next_cursor: null | string;
      total_count: number;
    };
    partitions: RagiePartition[];
  } | null;
  error?: string;
  details?: string;
}

export class RagieService {
  private static baseUrl = '/api/ragie';

  static async getPartitions(): Promise<RagieApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/partitions`);
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to fetch partitions');
      }
      
      return result;
    } catch (error) {
      console.error('RagieService.getPartitions error:', error);
      return {
        success: false,
        data:null,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  static async createPartition(name: string): Promise<RagieApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/partitions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to create partition');
      }
      
      return result;
    } catch (error) {
      console.error('RagieService.createPartition error:', error);
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  static async deletePartition(id: string): Promise<RagieApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/partitions/${id}`, {
        method: 'DELETE'
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete partition');
      }
      
      return result;
    } catch (error) {
      console.error('RagieService.deletePartition error:', error);
      return {
        success: false,
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
}
