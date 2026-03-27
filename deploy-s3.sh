#!/bin/bash
# Déploiement du frontend PocMaster Roadmap sur S3
# Usage: ./deploy-s3.sh [BUCKET_NAME] [REGION]
# Par défaut: pocmaster-roadmap, eu-west-1

BUCKET="${1:-pocmaster-roadmap}"
REGION="${2:-eu-east-1}"

echo "Déploiement vers s3://$BUCKET ($REGION)..."
aws s3 sync . s3://$BUCKET/ \
  --region "$REGION" \
  --exclude ".git/*" \
  --exclude "node_modules/*" \
  --exclude "*.md" \
  --exclude "deploy-s3.sh" \
  --delete

echo "✓ Déploiement terminé."
echo "URL: https://$BUCKET.s3.$REGION.amazonaws.com/index.html"
