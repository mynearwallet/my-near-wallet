import React from 'react';
import styled, { keyframes } from 'styled-components';

import ImgMeteorAppIcon from '../../images/meteor-wallet-app-icon.png';
import ImgMyNearWallet from '../../images/mynearwallet-cropped.svg';

const travel = keyframes`
    0% { transform: translateX(0); opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { transform: translateX(40px); opacity: 0; }
`;

/*
 * Header band of the sunset notice: the MyNearWallet icon hands over to the Meteor Wallet app
 * icon. It bleeds to the modal's edges (the modal pads its content by 25px).
 */
const Band = styled.div`
    margin: -25px -25px 0;
    padding: 32px 25px 28px;
    background-color: #f5f4fb;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;

    .app {
        flex: none;
        display: block;
    }

    .from {
        width: 52px;
        height: 52px;
        box-sizing: border-box;
        padding: 11px;
        border-radius: 15px;
        background-color: #fff;
        box-shadow: 0 0 0 1px rgba(36, 39, 42, 0.08), 0 1px 2px rgba(36, 39, 42, 0.06);
        object-fit: contain;
    }

    .to {
        width: 60px;
        height: 60px;
        border-radius: 17px;
        box-shadow: 0 8px 20px -6px rgba(84, 49, 245, 0.45);
    }

    .path {
        position: relative;
        width: 52px;
        height: 12px;
        flex: none;

        ::before {
            content: '';
            position: absolute;
            left: 0;
            right: 10px;
            top: 5px;
            border-top: 2px dotted #c8c2ec;
        }

        svg {
            position: absolute;
            right: 0;
            top: 0;
            color: #5431f5;
        }

        .dot {
            position: absolute;
            left: 0;
            top: 4px;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background-color: #5431f5;
            animation: ${travel} 1.8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
            .dot {
                display: none;
            }
        }
    }
`;

/** MyNearWallet → Meteor Wallet, shown at the top of the sunset notice. */
export default function MigrationMark() {
    return (
        <Band role='img' aria-label='MyNearWallet to Meteor Wallet'>
            <img className='app from' src={ImgMyNearWallet} alt='' />
            <span className='path' aria-hidden='true'>
                <span className='dot' />
                <svg width='8' height='12' viewBox='0 0 8 12' fill='none'>
                    <path
                        d='M1.5 1.5 6 6l-4.5 4.5'
                        stroke='currentColor'
                        strokeWidth='2'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    />
                </svg>
            </span>
            <img className='app to' src={ImgMeteorAppIcon} alt='' />
        </Band>
    );
}
