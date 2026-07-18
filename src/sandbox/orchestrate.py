import argparse
import json
from daytona import Daytona, DaytonaConfig

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--input', required=True, help='Path to input JSON file')
    parser.add_argument('--output', required=True, help='Path to output JSON file')
    parser.add_argument('--api_key', required=True, help='Daytona API key')
    args = parser.parse_args()

    # Load input
    with open(args.input, 'r') as f:
        request = json.load(f)

    # Configure Daytona
    config = DaytonaConfig(api_key=args.api_key)
    daytona = Daytona(config)

    # Create sandbox
    sandbox = daytona.create()

    # Upload input file to sandbox (if needed)
    # sandbox.upload_file(args.input, '/workspace/input/request.json')

    # Run code in sandbox (example: run a script that processes the request)
    response = sandbox.process.code_run('print("Hello World from code!")')
    result = {
        'exit_code': response.exit_code,
        'result': response.result,
        'sandbox_id': sandbox.id,
    }

    # Download output files from sandbox (if needed)
    # sandbox.download_file('/workspace/output/offers.json', 'offers.json')

    # Write result to output file
    with open(args.output, 'w') as f:
        json.dump(result, f)

if __name__ == '__main__':
    main()
